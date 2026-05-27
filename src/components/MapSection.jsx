import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";

export default function MapSection() {

  const [nodes, setNodes] = useState({});

  useEffect(() => {

    const nodeRef = ref(db, "nodes");

    onValue(nodeRef, (snapshot) => {
      const data = snapshot.val();
      if (data) setNodes(data);
    });

  }, []);

  return (
    <div className="flex-1 bg-white rounded-3xl p-5 shadow-lg">

      <h2 className="text-2xl font-bold mb-4">
        🌍 Live Disaster Map
      </h2>

      <div className="h-[600px] rounded-2xl overflow-hidden">

        <MapContainer
          center={[7.8731, 80.7718]}
          zoom={8}
          className="h-full w-full"
        >

          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* LIVE MARKERS */}
          {Object.keys(nodes).map((key) => {

            const node = nodes[key];

            return (
              <Marker key={key} position={[node.lat, node.lng]}>

                <Popup>
                  <b>{key}</b>
                  <br />
                  Status: {node.status}
                  <br />
                  {node.label}
                </Popup>

              </Marker>
            );

          })}

        </MapContainer>

      </div>

    </div>
  );
}