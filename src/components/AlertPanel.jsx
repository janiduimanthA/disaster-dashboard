import {
  FaExclamationTriangle,
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function AlertPanel() {
  return (
    <div className="w-[340px] bg-white rounded-3xl shadow-lg p-5">

      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-2xl font-bold">
            🚨 LIVE ALERTS
          </h2>

          <p className="text-gray-500">
            Real-time incoming alerts
          </p>
        </div>

        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
          5
        </div>

      </div>

      <div className="space-y-5">

        {/* ALERT CARD */}
        <div className="bg-red-50 border border-red-200 rounded-3xl p-5 hover:shadow-xl transition-all duration-300">

          <div className="flex justify-between">

            <div className="flex gap-4">

              <div className="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl">
                <FaExclamationTriangle />
              </div>

              <div>

                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs inline-block mb-2">
                  HIGH PRIORITY
                </div>

                <h3 className="text-2xl font-bold">
                  NODE_A
                </h3>

                <p className="text-red-500 font-semibold text-lg">
                  Flood Detected
                </p>

              </div>

            </div>

            <p className="text-gray-500">
              10:32 AM
            </p>

          </div>

          <div className="flex items-center gap-2 mt-4 text-gray-600">
            <FaMapMarkerAlt />
            <p>Kelani River Area</p>
          </div>

        </div>

      </div>

    </div>
  );
}