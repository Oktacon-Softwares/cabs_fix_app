"use client";

import { useEffect, useState } from "react";
import { MapPin, LoaderCircle } from "lucide-react";

export default function LocationAutocomplete({
  label,
  placeholder,
  value,
  onChange,
  icon: Icon = MapPin,
  iconColor = "text-green-600",
}) {
  const [query, setQuery] = useState(value?.label || "");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  const selectedLabel = value?.label || "";

  // Sync the input when a location is selected, swapped, or cleared.
  useEffect(() => {
    setQuery(selectedLabel);
  }, [selectedLabel]);

  // Search for locations using the free Photon service.
  useEffect(() => {
    if (selectedLabel || query.trim().length < 3) {
      setSuggestions([]);
      setLoading(false);
      setSearchError("");
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setSearchError("");
    setSuggestions([]);

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          q: query.trim(),
          limit: "5",
          lang: "en",
        });

        const response = await fetch(
          `https://photon.komoot.io/api/?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Location search failed.");
        }

        const data = await response.json();

        const results = (data.features || [])
          .filter(
            (feature) =>
              Array.isArray(feature.geometry?.coordinates) &&
              feature.geometry.coordinates.length >= 2
          )
          .map((feature) => {
            const properties = feature.properties || {};
            const [longitude, latitude] = feature.geometry.coordinates;

            const parts = [
              properties.name,
              properties.street,
              properties.city,
              properties.state,
              properties.country,
            ].filter(Boolean);

            return {
              label: [...new Set(parts)].join(", "),
              lat: latitude,
              lon: longitude,
            };
          })
          .filter((location) => location.label);

        setSuggestions(results);
      } catch (error) {
        if (error.name !== "AbortError") {
          setSuggestions([]);
          setSearchError("Unable to search locations. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, selectedLabel]);

  const handleInputChange = (event) => {
    const nextQuery = event.target.value;

    setQuery(nextQuery);
    setSuggestions([]);
    setSearchError("");
    onChange(null);
  };

  const handleSelect = (location) => {
    setQuery(location.label);
    setSuggestions([]);
    setSearchError("");
    onChange(location);
  };

  return (
    <div className="relative">
      <label className="mb-2 block text-xs font-bold text-gray-600">
        {label}
      </label>

      <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition focus-within:border-yellow-500 focus-within:ring-2 focus-within:ring-yellow-100">
        <Icon size={19} className={`${iconColor} shrink-0`} />

        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder={placeholder || "Enter a location"}
          autoComplete="off"
          className="w-full min-w-0 bg-transparent px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
          aria-label={label}
          aria-autocomplete="list"
          aria-expanded={suggestions.length > 0}
        />

        {loading && (
          <LoaderCircle
            size={18}
            className="shrink-0 animate-spin text-gray-400"
          />
        )}
      </div>

      {value && (
        <p className="mt-1 text-xs text-green-700">Location selected</p>
      )}

      {!value && query.trim().length > 0 && query.trim().length < 3 && (
        <p className="mt-1 text-xs text-gray-500">
          Enter at least 3 characters.
        </p>
      )}

      {suggestions.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-gray-200 bg-white py-1 shadow-xl"
        >
          {suggestions.map((location, index) => (
            <li key={`${location.lat}-${location.lon}-${index}`}>
              <button
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => handleSelect(location)}
                className="flex w-full items-start gap-3 px-4 py-3 text-left text-sm text-gray-700 transition hover:bg-yellow-50"
              >
                <MapPin
                  size={17}
                  className="mt-0.5 shrink-0 text-gray-400"
                />
                <span>{location.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {!loading &&
        !value &&
        query.trim().length >= 3 &&
        suggestions.length === 0 &&
        !searchError && (
          <p className="mt-1 text-xs text-gray-500">
            No matching locations found. Try a nearby area or landmark.
          </p>
        )}

      {searchError && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {searchError}
        </p>
      )}
    </div>
  );
}