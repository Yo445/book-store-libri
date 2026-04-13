import LogoIcon from "@/assets/icons/LogoIcon";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-7 border-b border-gray-200">
      
      {/* Left side */}
      <div className="flex items-center gap-6">
        {/* You can add links here later */}
      </div>

      {/* Center logo */}
      <div className="flex items-center gap-3 absolute left-1/2 -translate-x-1/2">
        {/* <div className="w-12 h-12  flex items-center justify-center"> */}
          {/* Icon here */}
          <LogoIcon width={30} height={30} />
        {/* </div> */}
        <span className="text-lg font-semibold text-gray-900 tracking-wide">
          Libri
        </span>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6">
        <div className="border-l border-gray-300 pl-6">
          {/* Search icon */}
        </div>

        <div className="border-l border-gray-300 pl-6">
          {/* <button className="bg-gray-900 text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-700 transition-colors">
            Sign up
          </button> */}
        </div>
      </div>

    </nav>
  );
};

export default Navbar;