import {
  FaBroadcastTower,
  FaChartLine,
} from "react-icons/fa";

import { useEffect, useState } from "react";

import { ref, onValue } from "firebase/database";

import { db } from "../firebase";

export default function StatsPanel() {

  const [stats, setStats] = useState({
    activeNodes: 0,
    sosAlerts: 0,
    aiRisk: "LOW",
  });

  useEffect(() => {

    const systemRef = ref(db, "system");

    onValue(systemRef, (snapshot) => {

      const data = snapshot.val();

      console.log("Firebase Data:", data);

      if (data) {
        setStats(data);
      }

    });

  }, []);

  return (

    <div className="bg-white p-5 rounded-3xl shadow-lg w-[340px]">

      <h1 className="text-2xl font-bold mb-5">
        Firebase Live Data
      </h1>

      <div className="space-y-5">

        {/* Active Nodes */}
        <div className="bg-blue-50 p-5 rounded-2xl flex justify-between">

          <div>

            <p className="text-gray-500">
              Active Nodes
            </p>

            <h1 className="text-5xl font-bold text-blue-500">
              {stats.activeNodes}
            </h1>

          </div>

          <FaBroadcastTower className="text-5xl text-blue-500" />

        </div>

        {/* SOS Alerts */}
        <div className="bg-red-50 p-5 rounded-2xl flex justify-between">

          <div>

            <p className="text-gray-500">
              SOS Alerts
            </p>

            <h1 className="text-5xl font-bold text-red-500">
              {stats.sosAlerts}
            </h1>

          </div>

          <FaChartLine className="text-5xl text-red-500" />

        </div>

        {/* AI Risk */}
        <div className="bg-yellow-50 p-5 rounded-2xl">

          <p className="text-gray-500">
            AI Risk
          </p>

          <h1 className="text-5xl font-bold text-orange-500">
            {stats.aiRisk}
          </h1>

        </div>

      </div>

    </div>

  );
}