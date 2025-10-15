import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix default marker icon issue with Leaflet in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Set your exact coordinates here (KR Puram, Bengaluru)
const MY_LOCATION = [13.0096, 77.7019];

export function MapSection() {
  return (
    <div className="w-full h-64 mt-12 overflow-hidden shadow-lg rounded-xl">
      <MapContainer
        center={MY_LOCATION}
        zoom={15}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={MY_LOCATION}>
          <Popup>
            This is my location (K.R Puram, Bengaluru)
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default MapSection;