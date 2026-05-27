import { FaBell, FaCog, FaUserCircle } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="h-24 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white flex items-center justify-between px-8 shadow-xl border-b border-blue-900">

      {/* LEFT */}
      <div className="flex items-center gap-4">

        <div className="bg-blue-500 p-3 rounded-2xl shadow-lg">
          <FaBell size={28} />
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-wide">
            AI Disaster Communication System
          </h1>

          <p className="text-gray-300 text-lg">
            Rescue Control Dashboard
          </p>
        </div>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-8">

        {/* Notification */}
        <div className="relative cursor-pointer">

          <FaBell size={24} />

          <div className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 rounded-full flex items-center justify-center">
            5
          </div>

        </div>

        {/* Settings */}
        <FaCog size={24} className="cursor-pointer" />

        {/* User */}
        <div className="flex items-center gap-3">

          <FaUserCircle size={42} />

          <div>
            <h3 className="font-bold">
              Rescue Admin
            </h3>

            <p className="text-sm text-gray-300">
              Control Center
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}