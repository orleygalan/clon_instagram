import { FiCamera, FiSend } from "react-icons/fi";
import { MdOutlineMessage } from "react-icons/md";

export default function Encabezado() {
  return (
    <div className="w-full h-15 ">
      <header className="w-screen flex items-center justify-between px-4 py-2 border-b border-gray-200 bg-white fixed top-0 z-1">
        <div className="flex items-center">
          <FiCamera className="text-2xl cursor-pointer" />
        </div>
        <div className=" flex justify-center">
          <h1 className="font-[Billabong] text-3xl">Instagram</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative cursor-pointer">
            <MdOutlineMessage className="text-2xl" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </div>

          <FiSend className="text-2xl cursor-pointer" />
        </div>
      </header>
    </div>
  );
}
