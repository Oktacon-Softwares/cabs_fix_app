
"use client";

import { useEffect, useMemo, useState } from "react";
import * as L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";

const defaultCenter = [20.5937, 78.9629];

// Automatically move the map when pickup or drop-off changes.

function MapController({ pickup, drop, route }) {
  const map = useMap();

  useEffect(() => {
    if (route.length > 0) {
      const bounds = L.latLngBounds(route);

      map.fitBounds(bounds, {
        padding: [35, 35],
        maxZoom: 13,
        animate: true,
      });
    } else if (pickup && drop) {
      const bounds = L.latLngBounds(
        [pickup.lat, pickup.lon],
        [drop.lat, drop.lon]
      );

      map.fitBounds(bounds, {
        padding: [35, 35],
        maxZoom: 13,
      });
    } else if (pickup) {
      map.setView([pickup.lat, pickup.lon], 13);
    } else if (drop) {
      map.setView([drop.lat, drop.lon], 13);
    } else {
      map.setView(defaultCenter, 5);
    }
  }, [pickup, drop, route, map]);

  return null;
}


// Fix map sizing when the container changes.
function MapResizeHandler() {
  const map = useMap();

  useEffect(() => {
    const resizeMap = () => {
      map.invalidateSize({ pan: false });
    };

    const timer = setTimeout(resizeMap, 300);

    const observer = new ResizeObserver(resizeMap);
    observer.observe(map.getContainer());

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [map]);

  return null;
}

export default function BookingMap({ pickup, drop }) {
  const [route, setRoute] = useState([]);
  const [routeError, setRouteError] = useState("");
  const [routeLoading, setRouteLoading] = useState(false);

  // Green pickup marker.
  const pickupIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: `<div style="width:22px;height:22px;background:#16a34a;border:4px solid white;border-radius:50%;box-shadow:0 2px 8px #0005"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      }),
    []
  );

  // Red drop-off marker.
  const dropIcon = useMemo(
    () =>
      L.divIcon({
        className: "",
        html: `<div style="width:22px;height:22px;background:#dc2626;border:4px solid white;border-radius:50%;box-shadow:0 2px 8px #0005"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      }),
    []
  );

  // Fetch the driving route from OSRM.
  useEffect(() => {
    if (!pickup || !drop) {
      setRoute([]);
      setRouteError("");
      setRouteLoading(false);
      return;
    }

    const controller = new AbortController();

    async function getRoute() {
      setRouteLoading(true);
      setRouteError("");
      setRoute([]);

      try {
        const url =
          `https://router.project-osrm.org/route/v1/driving/` +
          `${pickup.lon},${pickup.lat};${drop.lon},${drop.lat}` +
          `?overview=full&geometries=geojson`;

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Route service unavailable.");
        }

        const data = await response.json();

        if (data.code !== "Ok" || !data.routes?.length) {
          throw new Error("No driving route found.");
        }

        const coordinates = data.routes[0].geometry.coordinates.map(
          ([longitude, latitude]) => [latitude, longitude]
        );

        setRoute(coordinates);
      } catch (error) {
        if (error.name !== "AbortError") {
          setRouteError(
            "Route preview is temporarily unavailable. Your selected locations are still saved."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setRouteLoading(false);
        }
      }
    }

    getRoute();

    return () => controller.abort();
  }, [pickup?.lat, pickup?.lon, drop?.lat, drop?.lon]);

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-gray-200">
      {/* Map heading */}
      <div className="flex items-center justify-between bg-gray-50 px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-gray-900">
            Your Route
          </h3>

          <p className="text-xs text-gray-500">
            Select pickup and destination to preview your route.
          </p>
        </div>

        {routeLoading && (
          <span className="text-xs text-yellow-700">
            Loading route...
          </span>
        )}
      </div>

      {/* Interactive OpenStreetMap */}
      <MapContainer
        center={defaultCenter}
        zoom={5}
        scrollWheelZoom={true}
        className="w-full"
        style={{
          height: "300px",
          width: "100%",
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapResizeHandler />

        <MapController
  pickup={pickup}
  drop={drop}
  route={route}
/>
        {/* Pickup marker */}
        {pickup && (
          <Marker
            position={[pickup.lat, pickup.lon]}
            icon={pickupIcon}
          />
        )}

        {/* Drop-off marker */}
        {drop && (
          <Marker
            position={[drop.lat, drop.lon]}
            icon={dropIcon}
          />
        )}

        {/* Driving route */}
        {route.length > 0 && (
          <Polyline
            positions={route}
            pathOptions={{
              color: "#eab308",
              weight: 5,
              opacity: 0.9,
            }}
          />
        )}
      </MapContainer>

      {/* Map legend */}
      <div className="flex flex-wrap gap-4 bg-white px-4 py-3 text-xs">
        <span className="flex items-center gap-2 text-gray-700">
          <span className="h-3 w-3 rounded-full bg-green-600" />
          Pickup
        </span>

        <span className="flex items-center gap-2 text-gray-700">
          <span className="h-3 w-3 rounded-full bg-red-600" />
          Drop-off
        </span>
      </div>

      {/* Route error */}
      {routeError && (
        <p className="bg-yellow-50 px-4 py-2 text-xs text-yellow-800">
          {routeError}
        </p>
      )}
    </div>
  );
}
