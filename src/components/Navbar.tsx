function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <h2 className="text-2xl font-bold ">Landing Page</h2>
      <ul className="flex gap-10">
        <li className="hover:text-blue-400 cursor-pointer">Home</li>
        <li className="hover:text-blue-400 cursor-pointer">About</li>
        <li className="hover:text-blue-400 cursor-pointer">Contact</li>      
      </ul>
    </nav>
  );
}
export default Navbar;
