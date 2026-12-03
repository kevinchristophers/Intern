// export default function Navbar() {
//   return (
//     <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
//       <h1 className="text-lg font-semibold text-gray-800">Admin Dashboard</h1>

//       <div className="flex items-center gap-4">
//         <input
//           type="text"
//           placeholder="Search..."
//           className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <div className="flex items-center gap-2">
//           <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">
//             A
//           </div>
//           <span className="text-sm font-medium text-gray-700">Admin</span>
//         </div>
//       </div>
//     </header>
//   )
// }
function NavBar({ name }) {
  return (
    <nav className="bg-gray-800 p-4 text-white">
      <h1>Kevin {name}</h1>
    </nav>
  );
}

export default NavBar;
