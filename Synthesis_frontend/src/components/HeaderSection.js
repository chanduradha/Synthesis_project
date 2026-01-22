// import React from 'react';

// function Header() {
//   return (
//     <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center py-6">
//           {/* Left side - Navigation or Title */}
      
//           {/* Right side - Logo */}
//           <div className="flex items-center">
//             <img
//               src="../new_logo-removebg-preview.png"
//               alt="Synthesis Winding Technologies"
//               className="h-24 w-auto object-contain hover:scale-105 transition-transform duration-300"
//             />
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;


//''''first working code''''//
// import React from 'react';

// function Header() {
//   return (
//     <header className="bg-[#096B68] h-24 overflow-visible">
//       <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 h-full">
        
//         <div className="flex justify-end items-center h-full">
//           {/* Responsive positioning */}
//           <div className="flex items-center -mt-2 mr-4 sm:mr-8 md:mr-12 lg:mr-16">
//             <img
//               src="../snipet-logo-removebg-preview.png"
//               alt="Synthesis Winding Technologies"
//               className="h-16 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-300 hover:scale-110"
//             />
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;





import React from 'react';

function Header() {
  return (
    <header className="bg-[#096B68] h-24 overflow-visible">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full relative">
          {/* Centered Title */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-white text-2xl sm:text-3xl md:text-4xl font-bold whitespace-nowrap">
              Winding Machine Monitoring
            </h1>
          </div>
          
          {/* Logo on the right */}
          <div className="ml-auto flex items-center -mt-2 mr-4 sm:mr-8 md:mr-12 lg:mr-16">
            <img
              src="../snipet-logo-removebg-preview.png"
              alt="Synthesis Winding Technologies"
              className="h-16 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-300 hover:scale-110"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;