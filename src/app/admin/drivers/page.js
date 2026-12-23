"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  ArrowLeft,
  Store,
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  X,
  Phone,
  Mail,
  MapPin,
  Car,
  CreditCard,
  FileText,
  ShieldCheck,
  UserCheck,
  UserX,
} from "lucide-react";

const DRIVERS_KEY = "cabsfix_drivers";
const VENDORS_KEY = "cabsfix_vendors";
const ASSIGNMENTS_KEY = "cabsfix_driver_assignments";



export default function DriversPage() {
  const [drivers, setDrivers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [assignments, setAssignments] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedDriverId, setSelectedDriverId] = useState(null);
  const [message, setMessage] = useState("");

  const selectedDriver = drivers.find(
    (driver) => driver.id === selectedDriverId
  );

  // Load saved data when the page opens.
  
  // Load saved data when the page opens.
  useEffect(() => {
    try {
      const savedDrivers = localStorage.getItem(DRIVERS_KEY);
      const savedVendors = localStorage.getItem(VENDORS_KEY);
      const savedAssignments = localStorage.getItem(ASSIGNMENTS_KEY);

      let driverData = savedDrivers
        ? JSON.parse(savedDrivers)
        : [];

      // Remove old sample drivers from saved browser data.
      driverData = driverData.filter(
        (driver) =>
          !["rahul patil", "amit sharma"].includes(
            driver.name?.trim().toLowerCase()
          )
      );

      setDrivers(driverData);
      setVendors(savedVendors ? JSON.parse(savedVendors) : []);
      setAssignments(
        savedAssignments ? JSON.parse(savedAssignments) : {}
      );

      // Save the cleaned driver list.
      localStorage.setItem(DRIVERS_KEY, JSON.stringify(driverData));
    } catch (error) {
      console.error("Unable to load saved information:", error);
      setMessage("Unable to load saved information.");
      setDrivers([]);
    }

    setLoaded(true);
  }, []);


  // Save driver information.
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(DRIVERS_KEY, JSON.stringify(drivers));
  }, [drivers, loaded]);

  // Save assignments.
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(assignments));
  }, [assignments, loaded]);

  // Read changes made in another browser tab.
  useEffect(() => {
    const refreshData = () => {
      try {
        setVendors(
          JSON.parse(localStorage.getItem(VENDORS_KEY) || "[]")
        );
        setAssignments(
          JSON.parse(localStorage.getItem(ASSIGNMENTS_KEY) || "{}")
        );
        setDrivers(
          JSON.parse(localStorage.getItem(DRIVERS_KEY) || "[]")
        );
      } catch {
        setMessage("Unable to refresh saved information.");
      }
    };

    window.addEventListener("storage", refreshData);

    return () => window.removeEventListener("storage", refreshData);
  }, []);

  const updateStatus = (id, status) => {
    setDrivers((current) =>
      current.map((driver) =>
        driver.id === id ? { ...driver, status } : driver
      )
    );

    // A rejected driver cannot remain assigned to a vendor.
    if (status === "Rejected") {
      setAssignments((current) => {
        const updated = { ...current };
        delete updated[id];
        return updated;
      });
    }

    setMessage(
      status === "Approved"
        ? "Driver approved successfully."
        : "Driver registration rejected."
    );
  };

  const assignVendor = (driverId, vendorId) => {
    const driver = drivers.find((item) => item.id === driverId);

    if (!driver || driver.status !== "Approved") {
      setMessage("Only approved drivers can be assigned.");
      return;
    }

    if (!vendorId) {
      setAssignments((current) => {
        const updated = { ...current };
        delete updated[driverId];
        return updated;
      });
      setMessage("Driver assignment removed.");
      return;
    }

    const vendor = vendors.find(
      (item) => String(item.id) === String(vendorId)
    );

    if (!vendor || vendor.status !== "Active") {
      setMessage("Please select an active vendor.");
      return;
    }

    setAssignments((current) => ({
      ...current,
      [driverId]: vendor.id,
    }));

    setMessage(`${driver.name} assigned to ${vendor.vendorName}.`);
  };

  const getVendorName = (driverId) => {
    const vendor = vendors.find(
      (item) =>
        String(item.id) === String(assignments[driverId])
    );

    return vendor ? vendor.vendorName : "Not Assigned";
  };

  const filteredDrivers = drivers.filter((driver) => {
    const matchesSearch = [
      driver.name,
      driver.phone,
      driver.city,
      driver.email,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || driver.status === filter;

    return matchesSearch && matchesFilter;
  });

  const counts = {
    total: drivers.length,
    pending: drivers.filter((d) => d.status === "Pending").length,
    approved: drivers.filter((d) => d.status === "Approved").length,
    rejected: drivers.filter((d) => d.status === "Rejected").length,
  };

  const statusStyle = {
    Pending: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
    Approved: "bg-green-400/10 text-green-400 border-green-400/20",
    Rejected: "bg-red-400/10 text-red-400 border-red-400/20",
  };

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-yellow-400"
        >
          <ArrowLeft size={18} />
          Back to Admin
        </Link>

        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-xl bg-gray-900 p-4">
            <Users size={32} className="text-yellow-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">
              Driver Management
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Review registrations, approve drivers and assign vendors.
            </p>
          </div>
        </div>

        {message && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            {message}
            <button
              onClick={() => setMessage("")}
              aria-label="Close message"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Drivers", value: counts.total, icon: Users, color: "text-blue-400" },
            { label: "Pending Requests", value: counts.pending, icon: Clock, color: "text-yellow-400" },
            { label: "Approved", value: counts.approved, icon: CheckCircle, color: "text-green-400" },
            { label: "Rejected", value: counts.rejected, icon: XCircle, color: "text-red-400" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-800 bg-gray-900 p-5"
            >
              <item.icon size={23} className={item.color} />
              <p className="mt-4 text-sm text-gray-400">{item.label}</p>
              <p className="mt-1 text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Driver Registration Requests */}
        <section className="rounded-2xl border border-gray-800 bg-gray-900 p-4 sm:p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold">
              Driver Registration Requests
            </h2>
            <p className="mt-1 text-sm text-gray-400">
              Review submitted driver details and take an approval decision.
            </p>
          </div>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, phone, email or city..."
                className="w-full rounded-xl border border-gray-700 bg-gray-950 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-yellow-400"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-sm text-white outline-none focus:border-yellow-400"
            >
              <option>All</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400">
                  <th className="px-4 py-4 font-medium">Driver</th>
                  <th className="px-4 py-4 font-medium">Contact</th>
                  <th className="px-4 py-4 font-medium">City</th>
                  <th className="px-4 py-4 font-medium">Vehicle</th>
                  <th className="px-4 py-4 font-medium">Status</th>
                  <th className="px-4 py-4 font-medium">Assigned Vendor</th>
                  <th className="px-4 py-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDrivers.map((driver) => (
                  <tr
                    key={driver.id}
                    className="border-b border-gray-800/70 last:border-0"
                  >
                    <td className="px-4 py-4 font-semibold">
                      {driver.name}
                    </td>
                    <td className="px-4 py-4 text-gray-400">
                      {driver.phone}
                    </td>
                    <td className="px-4 py-4 text-gray-400">
                      {driver.city}
                    </td>
                    <td className="px-4 py-4 text-gray-400">
                      {driver.vehicle}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle[driver.status]}`}
                      >
                        {driver.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      {driver.status === "Approved" ? (
                        <select
                          value={assignments[driver.id] || ""}
                          onChange={(e) =>
                            assignVendor(driver.id, e.target.value)
                          }
                          className="max-w-[190px] rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-xs text-white outline-none focus:border-yellow-400"
                        >
                          <option value="">Not Assigned</option>
                          {vendors
                            .filter((vendor) => vendor.status === "Active")
                            .map((vendor) => (
                              <option key={vendor.id} value={vendor.id}>
                                {vendor.vendorName}
                              </option>
                            ))}
                        </select>
                      ) : (
                        <span className="text-xs text-gray-500">
                          Approve driver first
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedDriverId(driver.id)}
                          title="View details"
                          className="rounded-lg border border-gray-700 p-2 text-gray-300 hover:border-blue-400 hover:text-blue-400"
                        >
                          <Eye size={17} />
                        </button>

                        {driver.status === "Pending" && (
                          <>
                            <button
                              onClick={() =>
                                updateStatus(driver.id, "Approved")
                              }
                              title="Approve driver"
                              className="rounded-lg border border-green-500/30 p-2 text-green-400 hover:bg-green-500/10"
                            >
                              <CheckCircle size={17} />
                            </button>
                            <button
                              onClick={() =>
                                updateStatus(driver.id, "Rejected")
                              }
                              title="Reject driver"
                              className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/10"
                            >
                              <XCircle size={17} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredDrivers.length === 0 && (
              <div className="py-12 text-center text-sm text-gray-500">
                No driver requests found.
              </div>
            )}
          </div>
        </section>

        {/* Assignment Information */}
        <section className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center gap-3">
            <Store className="text-yellow-400" size={25} />
            <h2 className="text-lg font-bold">
              Driver–Vendor Assignment
            </h2>
          </div>

          <p className="mt-3 text-sm text-gray-400">
            Select an active vendor from the Assigned Vendor column for an
            approved driver. The assignment will also appear in Vendor
            Management under Connected Drivers.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <AssignmentInfo
              icon={Clock}
              label="Pending"
              description="Cannot be assigned"
              color="text-yellow-400"
            />
            <AssignmentInfo
              icon={UserCheck}
              label="Approved"
              description="Can be assigned"
              color="text-green-400"
            />
            <AssignmentInfo
              icon={UserX}
              label="Rejected"
              description="Cannot be assigned"
              color="text-red-400"
            />
          </div>
        </section>
      </div>

      {/* Driver Details Modal */}
      {selectedDriver && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSelectedDriverId(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-800 bg-gray-900 p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Driver Details</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Registration information and submitted documents
                </p>
              </div>
              <button
                onClick={() => setSelectedDriverId(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-800 hover:text-white"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-6 flex items-center justify-between gap-3 rounded-xl bg-gray-950 p-4">
              <div>
                <p className="font-bold">{selectedDriver.name}</p>
                <p className="mt-1 text-xs text-gray-400">
                  Driver ID: DRV-{String(selectedDriver.id).padStart(4, "0")}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle[selectedDriver.status]}`}
              >
                {selectedDriver.status}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Detail icon={Phone} label="Mobile Number" value={selectedDriver.phone} />
              <Detail icon={Mail} label="Email Address" value={selectedDriver.email} />
              <Detail icon={MapPin} label="City" value={selectedDriver.city} />
              <Detail icon={Car} label="Vehicle Type" value={selectedDriver.vehicle} />
              <Detail icon={CreditCard} label="Driving Licence" value={selectedDriver.license} />
              <Detail icon={ShieldCheck} label="Experience" value={selectedDriver.experience} />
            </div>

            <div className="mt-7">
              <h3 className="mb-3 font-semibold">Submitted Documents</h3>
              <div className="space-y-2">
                {(selectedDriver.documents || []).map((doc) => (
                  <div
                    key={doc.name}
                    className="flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-950 p-3"
                  >
                    <FileText className="text-yellow-400" size={20} />
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.file}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs text-gray-500">
                These are sample document names. Actual uploaded files and
                previews will be connected later.
              </p>
            </div>

            <div className="mt-7 rounded-xl border border-gray-800 bg-gray-950 p-4">
              <p className="text-xs text-gray-500">Assigned Vendor</p>
              <p className="mt-1 font-semibold">
                {getVendorName(selectedDriver.id)}
              </p>
            </div>

            {selectedDriver.status === "Approved" && (
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium">
                  Assign to Vendor
                </label>
                <select
                  value={assignments[selectedDriver.id] || ""}
                  onChange={(e) =>
                    assignVendor(selectedDriver.id, e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none focus:border-yellow-400"
                >
                  <option value="">Not Assigned</option>
                  {vendors
                    .filter((vendor) => vendor.status === "Active")
                    .map((vendor) => (
                      <option key={vendor.id} value={vendor.id}>
                        {vendor.vendorName}
                      </option>
                    ))}
                </select>
              </div>
            )}

            {selectedDriver.status === "Pending" && (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() =>
                    updateStatus(selectedDriver.id, "Approved")
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-3 font-bold text-white hover:bg-green-600"
                >
                  <CheckCircle size={18} /> Approve Driver
                </button>
                <button
                  onClick={() =>
                    updateStatus(selectedDriver.id, "Rejected")
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 font-bold text-red-400 hover:bg-red-500/20"
                >
                  <XCircle size={18} /> Reject Driver
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

function Detail({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-950 p-3">
      <Icon size={18} className="mt-0.5 shrink-0 text-yellow-400" />
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}

function AssignmentInfo({ icon: Icon, label, description, color }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-950 p-4">
      <Icon size={20} className={color} />
      <p className="mt-2 font-semibold">{label}</p>
      <p className="mt-1 text-xs text-gray-500">{description}</p>
    </div>
  );
}