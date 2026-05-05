import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from "react-leaflet";
import ReportIssueModal from "./ReportIssueModal";

/* fix marker icons */
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ClickHandler({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng);
    },
  });

  return null;
}

export default function LiveMap() {
  const [complaints, setComplaints] = useState([]);
  const [modal, setModal] = useState(false);
  const [position, setPosition] = useState(null);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/complaints`,
      );

      setComplaints(res.data.complaints);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <>
      <div className="h-[500px] w-full overflow-hidden rounded-[28px]">
        <MapContainer
          center={[28.6139, 77.209]}
          zoom={12}
          scrollWheelZoom
          className="h-full w-full z-0"
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ClickHandler
            onPick={(latlng) => {
              setPosition(latlng);
              setModal(true);
            }}
          />

          {complaints.map((item) => (
            <Marker
              key={item._id}
              position={[item.location.lat, item.location.lng]}
            >
              <Popup>
                <strong>{item.title}</strong>
                <br />
                {item.category}
                <br />
                {item.status}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <ReportIssueModal
        open={modal}
        onClose={() => setModal(false)}
        position={position}
        refresh={fetchComplaints}
      />
    </>
  );
}
