import Navbar from "../components/Navbar";
import AlertPanel from "../components/AlertPanel";
import MapSection from "../components/MapSection";
import StatsPanel from "../components/StatsPanel";
import OverviewCards from "../components/OverviewCards";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="flex gap-5 p-5">

        <AlertPanel />

        <div className="flex-1">

          <div className="flex gap-5">

            <MapSection />

            <StatsPanel />

          </div>

          <OverviewCards />

        </div>

      </div>

    </div>
  );
}