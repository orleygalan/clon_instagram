import { FaHeart, FaHome, FaPlusCircle, FaSearch, FaUserCircle } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <>
      <header className="w-screen h-15 bg-white fixed bottom-0 flex justify-center  items-center border-t border-black z-3">
        <nav className="flex justify-around w-full">
          <Link to="/">
            <FaHome className="text-[black] " size={24} />
          </Link>
          {/* <Link to="/like">
            <FaHeart className="text-[black] " size={24} />
          </Link> */}
          <Link to="/busqueda">
            <FaSearch className="text-[black] " size={24} />
          </Link>
          <Link to="/mas">
            <FaPlusCircle className="text-[black] " size={24} />
          </Link>
          <Link to="/profile">
            <FaUserCircle className="text-[black] " size={24} />
          </Link>
          <Link to="/admin">
            <MdAdminPanelSettings className="text-[#000000] " size={24} />
          </Link>
          {/* <Link to="/login">
            <MdAdminPanelSettings className="text-[#000000] " size={24} />
          </Link> */}
          {/* <Link to="/">
            <MdAdminPanelSettings className="text-[#000000] " size={24} />
          </Link> */}
        </nav>
      </header>
    </>
  );
}
