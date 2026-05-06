import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import ReportIssueModal from "./ReportIssueModal";
import useMapStore from "../../store/useMapStore";

/* red marker */
const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function ClickHandler({ onPick }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng);
    },
  });
  return null;
}

function FlyToComplaint() {
  const map = useMap();
  const { focusComplaint } = useMapStore();

  useEffect(() => {
    if (!focusComplaint) return;

    map.flyTo([focusComplaint.location.lat, focusComplaint.location.lng], 18, {
      duration: 2,
    });
  }, [focusComplaint]);

  return null;
}

export default function LiveMap() {
  const [complaints, setComplaints] = useState([]);
  const [modal, setModal] = useState(false);
  const [position, setPosition] = useState(null);

  const fetchComplaints = async () => {
    const res = await axios.get(
      `${import.meta.env.VITE_API_URL}/api/complaints`,
    );
    setComplaints(res.data.complaints);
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
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <FlyToComplaint />

          <ClickHandler
            onPick={(latlng) => {
              setPosition(latlng);
              setModal(true);
            }}
          />

          {complaints.map((item) => (
            <Marker
              key={item._id}
              icon={redIcon}
              position={[item.location.lat, item.location.lng]}
            >
              <Popup>
                <div className="w-[220px]">
                  {item.image && (
                    <img
                      src={item.image}
                      className="mb-2 h-28 w-full rounded-xl object-cover"
                    />
                  )}

                  <strong>{item.title}</strong>
                  <br />
                  <span>{item.category}</span>
                  <br />
                  <span className="capitalize text-red-500">{item.status}</span>
                </div>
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
