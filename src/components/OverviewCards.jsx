export default function OverviewCards() {
  return (
    <div className="grid grid-cols-4 gap-5 mt-5">

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <p className="text-gray-500">Active Nodes</p>
        <h1 className="text-5xl font-bold mt-2 text-blue-500">
          12
        </h1>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <p className="text-gray-500">Active Alerts</p>
        <h1 className="text-5xl font-bold mt-2 text-red-500">
          5
        </h1>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <p className="text-gray-500">AI Accuracy</p>
        <h1 className="text-5xl font-bold mt-2 text-purple-500">
          87%
        </h1>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-6">
        <p className="text-gray-500">Network Status</p>
        <h1 className="text-4xl font-bold mt-2 text-green-500">
          Stable
        </h1>
      </div>

    </div>
  );
}