import asyncio
import os

from fastapi import FastAPI, HTTPException



from sqlalchemy.orm import Session
from starlette.middleware.sessions import SessionMiddleware
from starlette.staticfiles import StaticFiles

from db import engine, Base
from models import OPCUAProgramData, OPCUAConnection
from Opcua_router import router as opcua_router, opcua_heartbeat_task
from login_page import login_router
from fastapi.middleware.cors import CORSMiddleware  # ADD THIS

app = FastAPI(
    title="OPC UA Connection Checker",
    description="API to check reachability and connectivity of OPC UA servers",
    version="1.0.0"
)


# ADD CORS MIDDLEWARE - PUT THIS BEFORE OTHER MIDDLEWARES
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=".*",  # In production, replace with specific origins like ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)


UPLOAD_DIR = "uploaded_machine_images"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app.mount(
    "/machine-images",
    StaticFiles(directory=UPLOAD_DIR),
    name="machine-images"
)
app.include_router(opcua_router)
app.include_router(login_router)





from fastapi.middleware.trustedhost import TrustedHostMiddleware

app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["*"]
)

app.add_middleware(SessionMiddleware, secret_key="Synthesis")






stator_options = [
    "GL420602 287.25.01.927 S100255",
    "GL420601 287.25.13.536 S100255"
]

tooling_options = [
    "DA_32MM_COMP_HOLDER",
    "DA_32MM_BTM_FING_HOLDER",
    "DA_32MM_EJECTOR_UNIT",
    "GA_60MM_COMP_HOLDER",
    "GA_60MM_BTM_FING_HOLDER",
    "GA_60MM_EJECTOR_UNIT"
]

program_options = [
    "32m 11ST DA_9.prg",
    "60m 11ST GA_9.prg"
]

wire_options = [
    {"Size": "2.5 mm²", "Length": "1.2 m"},
    {"Size": "3.5 mm²", "Length": "1.2 m"}
]


def populate_opcua_program_data(db: Session, opcua_connection_id: int):
    # Define data mapping per stator
    stator_data = {
        "GL420602 287.25.01.927 S100255": {
            "toolings": [
                "DA_32MM_COMP_HOLDER",
                "DA_32MM_BTM_FING_HOLDER",
                "DA_32MM_EJECTOR_UNIT"
            ],
            "program": "32m 11ST DA_9.prg"
        },
        "GL420601 287.25.13.536 S100255": {
            "toolings": [
                "GA_60MM_COMP_HOLDER",
                "GA_60MM_BTM_FING_HOLDER",
                "GA_60MM_EJECTOR_UNIT"
            ],
            "program": "60m 11ST GA_9.prg"
        }
    }

    wire_options = [
        {"Size": "2.5 mm²", "Length": "1.2 m"},
        {"Size": "3.5 mm²", "Length": "1.2 m"}
    ]

    # Insert one row per wire option for each stator
    for stator, details in stator_data.items():
        tooling_str = ", ".join(details["toolings"])  # combine all toolings
        for wire in wire_options:
            entry = OPCUAProgramData(
                opcua_connection_id=opcua_connection_id,
                stator=stator,
                tooling=tooling_str,
                winding_program=details["program"],
                spool=f"{wire['Size']} - {wire['Length']}"
            )
            db.add(entry)

    db.commit()
    print(f"✅ Populated OPCUAProgramData for Connection ID {opcua_connection_id}")







@app.on_event("startup")
async def on_startup():
    # ---------------------------------------
    # 1️⃣ Create DB tables
    # ---------------------------------------
    Base.metadata.create_all(bind=engine)
    print("✅ Tables created (if not already existing).")

    # ---------------------------------------
    # 2️⃣ Reset OPC UA connection status
    # (Very important for crash-safe behavior)
    # ---------------------------------------
    from sqlalchemy.orm import Session
    with Session(engine) as db:
        db.query(OPCUAConnection).update(
            {"status": "Disconnected"}
        )
        db.commit()
        print("🔄 OPC UA connection statuses reset to Disconnected")

    # ---------------------------------------
    # 3️⃣ Populate OPCUAProgramData (one-time)
    # ---------------------------------------
    with Session(engine) as db:
        existing = db.query(OPCUAProgramData).first()
        if not existing:
            populate_opcua_program_data(db, opcua_connection_id=1)
        else:
            print("ℹ️ OPCUAProgramData already populated — skipping.")

    # ---------------------------------------
    # 4️⃣ Start OPC UA heartbeat background task
    # ---------------------------------------
    asyncio.create_task(opcua_heartbeat_task())
    print(" OPC UA heartbeat task started")




if __name__ == "__main__":

    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8008)

#uvicorn main:app --host 0.0.0.0 --port 9679 --reload