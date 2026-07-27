import Button from "./Button";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-3xl font-bold text-green-600">
          VillageVaani
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 font-medium text-slate-700">
          <li className="hover:text-green-600 cursor-pointer">Home</li>
          <li className="hover:text-green-600 cursor-pointer">Services</li>
          <li className="hover:text-green-600 cursor-pointer">About</li>
          <li className="hover:text-green-600 cursor-pointer">Contact</li>
        </ul>

        <Button text="Login" />
      </div>
    </nav>
  );
}

export default Navbar;