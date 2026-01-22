#
#
#
#
# from opcua import Server
# import time
# import random
# from datetime import datetime
# from datetime import datetime
#
# # --- Create an OPC UA Server instance ---
# server = Server()
# server.set_endpoint("opc.tcp://0.0.0.0:4850/freeopcua/server/")
#
# # --- Set server name and URI ---
# server.set_server_name("MachineSampleDataServer")
# uri = "http://example.com/machine/sampledata"
# idx = server.register_namespace(uri)
#
# # --- Create an object to hold all variables ---
# machine_obj = server.nodes.objects.add_object(idx, "MachineData")
#
# # --- Possible values for simulation ---
# stator_options = [
#     "GL420602 287.25.01.927 S100255",
#     "GL420601 287.25.13.536 S100255"
# ]
#
# tooling_options = [
#     "DA_32MM_COMP_HOLDER",
#     "DA_32MM_BTM_FING_HOLDER",
#     "DA_32MM_EJECTOR_UNIT",
#     "GA_60MM_COMP_HOLDER",
#     "GA_60MM_BTM_FING_HOLDER",
#     "GA_60MM_EJECTOR_UNIT"
# ]
#
# program_options = [
#     "32m 11ST DA_9.prg",
#     "60m 11ST GA_9.prg"
# ]
#
# wire_options = [
#     {"Size": "2.5 mm²", "Length": "1.2 m"},
#     {"Size": "3.5 mm²", "Length": "1.2 m"}
# ]
#
# # --- Create OPC UA variables ---
# stator_var = machine_obj.add_variable(idx, "Stator", "")
# tooling_var = machine_obj.add_variable(idx, "Tooling", "")
# program_var = machine_obj.add_variable(idx, "Program", "")
# wire_var = machine_obj.add_variable(idx, "Wire", "")
#
# # Allow client to read/write
# stator_var.set_writable()
# tooling_var.set_writable()
# program_var.set_writable()
# wire_var.set_writable()
#
# # --- Start the server ---
# server.start()
# print("✅ OPC UA Server started at opc.tcp://0.0.0.0:4850/freeopcua/server/")
#
# try:
#     while True:
#         # Randomly choose data
#         stator_value = random.choice(stator_options)
#         tooling_value = random.sample(tooling_options,3)
#         program_value = random.choice(program_options)
#         wire_value = random.choice(wire_options)
#
#         # Add a timestamp to wire data
#         # wire_value["Timestamp"] = datetime.now().strftime("%H:%M:%S")
#
#         # Update OPC UA variables
#         stator_var.set_value(stator_value)
#         tooling_var.set_value(", ".join(tooling_value))
#         program_var.set_value(program_value)
#         wire_var.set_value(str(wire_value))
#
#         # Print to console for visibility
#         print("\n--- Updated Values ---")
#         print(f"Stator : {stator_value}")
#         print(f"Tooling: {tooling_value}")
#         print(f"Program: {program_value}")
#         print(f"Wire   : {wire_value}")
#
#         # Update every 5 seconds
#         time.sleep(5)
#
# except KeyboardInterrupt:
#     print("🛑 Server stopped by user.")
# finally:
#     server.stop()
#     print("🔒 Server stopped.")




#
# from opcua import Server
# import time
# import random
# from datetime import datetime
# import csv
# from pathlib import Path
#
# # =====================================================
# # LOAD AXIS SPEED DATA FROM CSV
# # =====================================================
# CSV_PATH = Path("IST-1 index axis current reading.csv")
#
# AXIS_SPEED_VALUES = []
#
# with open(CSV_PATH, newline="") as csvfile:
#     reader = csv.reader(csvfile)
#     header = next(reader, None)
#
#     for row in reader:
#         try:
#             speed = float(row[1])
#             AXIS_SPEED_VALUES.append(speed)
#         except (IndexError, ValueError):
#             continue
#
# print(f"✅ Loaded {len(AXIS_SPEED_VALUES)} axis speed samples")
#
# # =====================================================
# # OPC UA SERVER SETUP
# # =====================================================
# server = Server()
# server.set_endpoint("opc.tcp://0.0.0.0:4850/freeopcua/server/")
# server.set_server_name("MachineSampleDataServer")
#
# uri = "http://example.com/machine/sampledata"
# idx = server.register_namespace(uri)
#
# machine_obj = server.nodes.objects.add_object(idx, "MachineData")
#
# # =====================================================
# # SIMULATION DATA
# # =====================================================
# stator_options = [
#     "GL420602 287.25.01.927 S100255",
#     "GL420601 287.25.13.536 S100255"
# ]
#
# tooling_options = [
#     "DA_32MM_COMP_HOLDER",
#     "DA_32MM_BTM_FING_HOLDER",
#     "DA_32MM_EJECTOR_UNIT",
#     "GA_60MM_COMP_HOLDER",
#     "GA_60MM_BTM_FING_HOLDER",
#     "GA_60MM_EJECTOR_UNIT"
# ]
#
# program_options = [
#     "32m 11ST DA_9.prg",
#     "60m 11ST GA_9.prg"
# ]
#
# wire_options = [
#     "2.5 mm² - 1.2 m",
#     "3.5 mm² - 1.2 m"
# ]
#
# MATCH_COMBINATION = {
#     "stator": "GL420602 287.25.01.927 S100255",
#     "tooling": "DA_32MM_COMP_HOLDER, DA_32MM_BTM_FING_HOLDER, DA_32MM_EJECTOR_UNIT",
#     "wire": "2.5 mm² - 1.2 m",
#     "program": "32m 11ST DA_9.prg"
# }
#
# # =====================================================
# # OPC UA VARIABLES
# # =====================================================
# stator_var = machine_obj.add_variable(idx, "Stator", "")
# tooling_var = machine_obj.add_variable(idx, "Tooling", "")
# program_var = machine_obj.add_variable(idx, "Program", "")
# wire_var = machine_obj.add_variable(idx, "Wire", "")
# status_var = machine_obj.add_variable(idx, "Status", False)
#
# axis_speed_var = machine_obj.add_variable(idx, "AxisSpeed", 0.0)
#
# # 🔹 A / P / Q in PERCENTAGE
# availability_var = machine_obj.add_variable(idx, "Availability", 100.0)
# performance_var = machine_obj.add_variable(idx, "Performance", 100.0)
# quality_var = machine_obj.add_variable(idx, "Quality", 100.0)
#
# for var in [
#     stator_var,
#     tooling_var,
#     program_var,
#     wire_var,
#     status_var,
#     axis_speed_var,
#     availability_var,
#     performance_var,
#     quality_var
# ]:
#     var.set_writable()
#
# # =====================================================
# # START SERVER
# # =====================================================
# server.start()
# print("✅ OPC UA Server started at opc.tcp://0.0.0.0:4850/freeopcua/server/")
#
# # =====================================================
# # SIMULATION LOOP
# # =====================================================
# try:
#     start_time = time.time()
#     speed_index = 0
#     speed_count = len(AXIS_SPEED_VALUES)
#
#     while True:
#         elapsed = int(time.time() - start_time)
#
#         # -------------------------------------------------
#         # Matching vs Random data
#         # -------------------------------------------------
#         if elapsed % 5 == 0:
#             stator_value = MATCH_COMBINATION["stator"]
#             tooling_value = MATCH_COMBINATION["tooling"]
#             wire_value = MATCH_COMBINATION["wire"]
#             program_value = MATCH_COMBINATION["program"]
#             mode = "✅ MATCH MODE"
#         else:
#             stator_value = random.choice(stator_options)
#             tooling_value = ", ".join(random.sample(tooling_options, 3))
#             wire_value = random.choice(wire_options)
#             program_value = random.choice(program_options)
#             mode = "🔄 RANDOM MODE"
#
#         # -------------------------------------------------
#         # Axis Speed playback
#         # -------------------------------------------------
#         current_speed = 0.0
#         if speed_count > 0:
#             current_speed = AXIS_SPEED_VALUES[speed_index]
#             axis_speed_var.set_value(current_speed)
#
#             speed_index += 1
#             if speed_index >= speed_count:
#                 speed_index = 0
#
#         # -------------------------------------------------
#         # SIMULATED A / P / Q (PERCENTAGE)
#         # -------------------------------------------------
#         availability = 100.0 if random.random() > 0.1 else random.uniform(60, 90)
#         performance = random.uniform(70, 100)
#         quality = random.uniform(92, 99)
#
#         availability_var.set_value(round(availability, 2))
#         performance_var.set_value(round(performance, 2))
#         quality_var.set_value(round(quality, 2))
#
#         # -------------------------------------------------
#         # Update variables
#         # -------------------------------------------------
#         stator_var.set_value(stator_value)
#         tooling_var.set_value(tooling_value)
#         program_var.set_value(program_value)
#         wire_var.set_value(wire_value)
#         status_var.set_value(availability > 0)
#
#         # -------------------------------------------------
#         # Console log
#         # -------------------------------------------------
#         print(f"\n[{mode}] {datetime.now().strftime('%H:%M:%S')}")
#         print(f"Axis Speed  : {current_speed:.2f}")
#         print(f"Availability: {availability:.2f}%")
#         print(f"Performance : {performance:.2f}%")
#         print(f"Quality     : {quality:.2f}%")
#
#         time.sleep(0.04)
#
# except KeyboardInterrupt:
#     print("🛑 Server stopped by user.")
# finally:
#     server.stop()
#     print("🔒 Server stopped.")








from opcua import Server
import time
import random
from datetime import datetime
import csv
from pathlib import Path

# =====================================================
# LOAD AXIS SPEED DATA FROM CSV
# =====================================================
CSV_PATH = Path("IST-1 index axis current reading.csv")

AXIS_SPEED_VALUES = []

with open(CSV_PATH, newline="") as csvfile:
    reader = csv.reader(csvfile)
    next(reader, None)  # skip header

    for row in reader:
        try:
            AXIS_SPEED_VALUES.append(float(row[1]))
        except (IndexError, ValueError):
            continue

print(f"✅ Loaded {len(AXIS_SPEED_VALUES)} axis speed samples")

# =====================================================
# OPC UA SERVER SETUP
# =====================================================
server = Server()
server.set_endpoint("opc.tcp://0.0.0.0:4850/freeopcua/server/")
server.set_server_name("MachineSampleDataServer")

uri = "http://example.com/machine/sampledata"
idx = server.register_namespace(uri)

machine_obj = server.nodes.objects.add_object(idx, "MachineData")

# =====================================================
# SIMULATION DATA
# =====================================================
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
    "2.5 mm² - 1.2 m",
    "3.5 mm² - 1.2 m"
]

MATCH_COMBINATION = {
    "stator": "GL420602 287.25.01.927 S100255",
    "tooling": "DA_32MM_COMP_HOLDER, DA_32MM_BTM_FING_HOLDER, DA_32MM_EJECTOR_UNIT",
    "wire": "2.5 mm² - 1.2 m",
    "program": "32m 11ST DA_9.prg"
}

# =====================================================
# OPC UA VARIABLES
# =====================================================
stator_var = machine_obj.add_variable(idx, "Stator", "")
tooling_var = machine_obj.add_variable(idx, "Tooling", "")
program_var = machine_obj.add_variable(idx, "Program", "")
wire_var = machine_obj.add_variable(idx, "Wire", "")
status_var = machine_obj.add_variable(idx, "Status", False)

axis_speed_var = machine_obj.add_variable(idx, "AxisSpeed", 0.0)

availability_var = machine_obj.add_variable(idx, "Availability", 100.0)
performance_var = machine_obj.add_variable(idx, "Performance", 100.0)
quality_var = machine_obj.add_variable(idx, "Quality", 100.0)

for var in [
    stator_var,
    tooling_var,
    program_var,
    wire_var,
    status_var,
    axis_speed_var,
    availability_var,
    performance_var,
    quality_var
]:
    var.set_writable()

# =====================================================
# MATCH / RANDOM MODE CONTROL
# =====================================================
MATCH_DURATION_SEC = 30
RANDOM_DURATION_SEC = 20

current_mode = "MATCH"
mode_start_time = time.time()

# =====================================================
# ABNORMAL AXIS SPEED CONTROL
# =====================================================
ABNORMAL_INTERVAL_SEC = 20
ABNORMAL_DURATION_SEC = 3
ABNORMAL_MIN = 0.5
ABNORMAL_MAX = 0.9

last_abnormal_start = 0
in_abnormal = False

# =====================================================
# START SERVER
# =====================================================
server.start()
print("✅ OPC UA Server started at opc.tcp://0.0.0.0:4850/freeopcua/server/")

# =====================================================
# SIMULATION LOOP
# =====================================================
try:
    speed_index = 0
    speed_count = len(AXIS_SPEED_VALUES)

    while True:
        now = time.time()

        # -------------------------------------------------
        # MATCH / RANDOM MODE SWITCH (TIME WINDOW)
        # -------------------------------------------------
        elapsed_mode = now - mode_start_time

        if current_mode == "MATCH" and elapsed_mode >= MATCH_DURATION_SEC:
            current_mode = "RANDOM"
            mode_start_time = now

        elif current_mode == "RANDOM" and elapsed_mode >= RANDOM_DURATION_SEC:
            current_mode = "MATCH"
            mode_start_time = now

        if current_mode == "MATCH":
            stator_value = MATCH_COMBINATION["stator"]
            tooling_value = MATCH_COMBINATION["tooling"]
            wire_value = MATCH_COMBINATION["wire"]
            program_value = MATCH_COMBINATION["program"]
            mode_label = "✅ MATCH MODE (30s)"

        else:
            stator_value = random.choice(stator_options)
            tooling_value = ", ".join(random.sample(tooling_options, 3))
            wire_value = random.choice(wire_options)
            program_value = random.choice(program_options)
            mode_label = "🔄 RANDOM MODE"

        # -------------------------------------------------
        # ABNORMAL AXIS SPEED LOGIC
        # -------------------------------------------------
        if not in_abnormal and (now - last_abnormal_start) > ABNORMAL_INTERVAL_SEC:
            in_abnormal = True
            last_abnormal_start = now

        if in_abnormal and (now - last_abnormal_start) > ABNORMAL_DURATION_SEC:
            in_abnormal = False

        if in_abnormal:
            axis_speed = random.uniform(ABNORMAL_MIN, ABNORMAL_MAX)
            axis_state = "⚠️ ABNORMAL"
        else:
            axis_speed = AXIS_SPEED_VALUES[speed_index]
            speed_index += 1
            if speed_index >= speed_count:
                speed_index = 0
            axis_state = "NORMAL"

        axis_speed_var.set_value(round(axis_speed, 4))

        # -------------------------------------------------
        # SIMULATED A / P / Q (%)
        # -------------------------------------------------
        availability = 100.0 if current_mode == "MATCH" else random.uniform(70, 95)
        performance = random.uniform(70, 100)
        quality = random.uniform(92, 99)

        availability_var.set_value(round(availability, 2))
        performance_var.set_value(round(performance, 2))
        quality_var.set_value(round(quality, 2))

        # -------------------------------------------------
        # UPDATE OPC UA VARIABLES
        # -------------------------------------------------
        stator_var.set_value(stator_value)
        tooling_var.set_value(tooling_value)
        program_var.set_value(program_value)
        wire_var.set_value(wire_value)
        status_var.set_value(availability > 0)

        # -------------------------------------------------
        # CONSOLE LOG
        # -------------------------------------------------
        print(f"\n[{mode_label}] {datetime.now().strftime('%H:%M:%S')}")
        print(f"Axis Speed  : {axis_speed:.3f} [{axis_state}]")
        print(f"Availability: {availability:.2f}%")
        print(f"Performance : {performance:.2f}%")
        print(f"Quality     : {quality:.2f}%")

        time.sleep(0.04)  # ~25 Hz

except KeyboardInterrupt:
    print("🛑 Server stopped by user.")
finally:
    server.stop()
    print("🔒 OPC UA Server stopped.")
