import Link from "next/link";
import { FaUserAlt } from "react-icons/fa";
import { IoIosSearch, IoMdHome } from "react-icons/io";
import { TiTag } from "react-icons/ti";

const Navbar = () => {
  return (
    <nav className="bg-[#001C29] px-8 py-4 fixed bottom-0 w-full h-[70px] flex items-center justify-center gap-5">
      <Link
        href="/"
        className="text-white hover:text-gray-300 p-6 flex flex-col items-center gap-1"
      >
        <IoMdHome size={24} />
        <span className="text-xs">Home</span>
      </Link>
      <Link
        href="/"
        className="text-white hover:text-gray-300 p-6 flex flex-col items-center gap-1"
      >
        <IoIosSearch size={24} />
        <span className="text-xs">Search</span>
      </Link>
      <Link
        href="/"
        className="text-white hover:text-gray-300 p-6 flex flex-col items-center gap-1"
      >
        <TiTag size={24} />
        <span className="text-xs">Wishlist</span>
      </Link>
      <Link
        href="/"
        className="text-white hover:text-gray-300 p-6 flex flex-col items-center gap-1"
      >
        <FaUserAlt size={24} />
        <span className="text-xs">Profile</span>
      </Link>
    </nav>
  );
};

export default Navbar;
