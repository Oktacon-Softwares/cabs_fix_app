"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Store, ArrowLeft, Users, Plus, X, Search, Pencil, Trash2,
  Eye, Phone, Mail, MapPin, CheckCircle, Ban, Car,
} from "lucide-react";

const VENDORS_KEY = "cabsfix_vendors";
const ASSIGNMENTS_KEY = "cabsfix_driver_assignments";

const emptyForm = {
  vendorName: "",
  ownerName: "",
  phone: "",
  email: "",
  city: "",
  address: "",
};

export default function VendorsPage() {
  const [vendors, setVendors] = useState([]);
  const [assignments, setAssignments] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [selectedVendor, setSelectedVendor] = useState(null);

  // Load vendors and driver assignments from browser storage.
  
useEffect(() => {
  const refreshData = () => {
    try {
      const savedVendors = localStorage.getItem(VENDORS_KEY);
      const savedAssignments = localStorage.getItem(ASSIGNMENTS_KEY);

      setVendors(savedVendors ? JSON.parse(savedVendors) : []);
      setAssignments(savedAssignments ? JSON.parse(savedAssignments) : {});
      setLoaded(true);
    } catch (error) {
      console.error("Unable to refresh saved information:", error);
      setLoaded(true);
    }
  };

  refreshData();

  window.addEventListener("storage", refreshData);

  return () => {
    window.removeEventListener("storage", refreshData);
  };
}, []);


  // Save changes whenever vendor or assignment data changes.
  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(VENDORS_KEY, JSON.stringify(vendors));
  }, [vendors, loaded]);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(assignments));
    window.dispatchEvent(new Event("cabsfix-data-updated"));
  }, [assignments, loaded]);

  const updateField = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const openAddForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
    setShowForm(true);
  };

  const openEditForm = (vendor) => {
    setForm({
      vendorName: vendor.vendorName,
      ownerName: vendor.ownerName,
      phone: vendor.phone,
      email: vendor.email,
      city: vendor.city,
      address: vendor.address,
    });
    setEditingId(vendor.id);
    setMessage("");
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.phone.length !== 10) {
      setMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (editingId !== null) {
      setVendors((prev) =>
        prev.map((vendor) =>
          vendor.id === editingId ? { ...vendor, ...form } : vendor
        )
      );
      setMessage("Vendor details updated successfully.");
    } else {
      const newVendor = {
        id: Date.now(),
        ...form,
        status: "Active",
        createdAt: new Date().toLocaleDateString("en-IN"),
      };

      setVendors((prev) => [...prev, newVendor]);
      setMessage("Vendor added successfully.");
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const toggleStatus = (id) => {
    setVendors((prev) =>
      prev.map((vendor) =>
        vendor.id === id
          ? {
              ...vendor,
              status: vendor.status === "Active" ? "Inactive" : "Active",
            }
          : vendor
      )
    );
  };

  const deleteVendor = (id) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) {
      return;
    }

    setVendors((prev) => prev.filter((vendor) => vendor.id !== id));

    // Remove assignments belonging to the deleted vendor.
    setAssignments((prev) => {
      const updated = { ...prev };

      Object.keys(updated).forEach((driverId) => {
        if (Number(updated[driverId]) === id) {
          delete updated[driverId];
        }
      });

      return updated;
    });

    setSelectedVendor(null);
    setMessage("Vendor deleted successfully.");
  };

  const filteredVendors = vendors.filter((vendor) =>
    `${vendor.vendorName} ${vendor.ownerName} ${vendor.city} ${vendor.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getAssignedDrivers = (vendorId) => {
    try {
      const savedDrivers = JSON.parse(
        localStorage.getItem("cabsfix_drivers") || "[]"
      );

      return savedDrivers.filter(
        (driver) =>
          Number(assignments[driver.id]) === Number(vendorId)
      );
    } catch {
      return [];
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-700 bg-gray-950 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-yellow-400";

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400"
        >
          <ArrowLeft size={18} /> Back to Admin
        </Link>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-gray-900 p-4">
              <Store size={32} className="text-yellow-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">
                Vendor Management
              </h1>
              <p className="mt-1 text-sm text-gray-400">
                Add and manage CabsFix vendors.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-bold text-gray-950 hover:bg-yellow-300"
          >
            <Plus size={19} /> Add Vendor
          </button>
        </div>

        {message && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            {message}
            <button onClick={() => setMessage("")} aria-label="Close message">
              <X size={17} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Stat label="Total Vendors" value={vendors.length} />
          <Stat
            label="Active Vendors"
            value={vendors.filter((v) => v.status === "Active").length}
            color="text-green-400"
          />
          <Stat
            label="Inactive Vendors"
            value={vendors.filter((v) => v.status === "Inactive").length}
            color="text-red-400"
          />
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <section className="mb-6 rounded-2xl border border-yellow-400/30 bg-gray-900 p-5 sm:p-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingId !== null ? "Edit Vendor" : "Add New Vendor"}
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  Enter the vendor's business and contact details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-800"
                aria-label="Close form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              {[
                ["vendorName", "Vendor / Company Name", "Enter company name"],
                ["ownerName", "Owner Full Name", "Enter owner name"],
                ["phone", "Mobile Number", "10-digit mobile number"],
                ["email", "Email Address", "Enter email address"],
                ["city", "City", "Enter city"],
                ["address", "Business Address", "Enter business address"],
              ].map(([name, label, placeholder]) => (
                <div key={name}>
                  <label className="mb-2 block text-sm font-medium">
                    {label} *
                  </label>
                  <input
                    name={name}
                    type={
                      name === "email"
                        ? "email"
                        : name === "phone"
                          ? "tel"
                          : "text"
                    }
                    inputMode={name === "phone" ? "numeric" : undefined}
                    maxLength={name === "phone" ? 10 : undefined}
                    value={form[name]}
                    onChange={
                      name === "phone"
                        ? (e) =>
                            setForm((prev) => ({
                              ...prev,
                              phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                            }))
                        : updateField
                    }
                    required
                    placeholder={placeholder}
                    className={inputClass}
                  />
                </div>
              ))}

              <div className="flex flex-wrap gap-3 pt-2 sm:col-span-2">
                <button
                  type="submit"
                  className="rounded-xl bg-yellow-400 px-6 py-3 font-bold text-gray-950 hover:bg-yellow-300"
                >
                  {editingId !== null ? "Update Vendor" : "Save Vendor"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-gray-700 px-6 py-3 font-semibold text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Vendor List */}
        <section className="rounded-2xl border border-gray-800 bg-gray-900 p-5 sm:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">All Vendors</h2>
              <p className="mt-1 text-sm text-gray-400">
                View and manage your registered vendors.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search vendors..."
                className="w-full rounded-xl border border-gray-700 bg-gray-950 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-yellow-400"
              />
            </div>
          </div>

          {filteredVendors.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-700 py-12 text-center">
              <Store size={38} className="mx-auto text-gray-600" />
              <p className="mt-4 font-semibold text-gray-300">
                {vendors.length === 0
                  ? "No vendors added yet"
                  : "No matching vendors found"}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                {vendors.length === 0
                  ? "Click Add Vendor to create your first vendor."
                  : "Try searching with another name or city."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-400">
                    <th className="px-4 py-4">Vendor</th>
                    <th className="px-4 py-4">Owner</th>
                    <th className="px-4 py-4">Contact</th>
                    <th className="px-4 py-4">City</th>
                    <th className="px-4 py-4">Drivers</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredVendors.map((vendor) => {
                    const assignedDrivers = getAssignedDrivers(vendor.id);

                    return (
                      <tr
                        key={vendor.id}
                        className="border-b border-gray-800/70 hover:bg-gray-800/40"
                      >
                        <td className="px-4 py-4 font-semibold">
                          {vendor.vendorName}
                        </td>
                        <td className="px-4 py-4 text-gray-300">
                          {vendor.ownerName}
                        </td>
                        <td className="px-4 py-4 text-gray-400">
                          <p>{vendor.phone}</p>
                          <p className="mt-1">{vendor.email}</p>
                        </td>
                        <td className="px-4 py-4 text-gray-300">
                          {vendor.city}
                        </td>
                        <td className="px-4 py-4">
                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                            {assignedDrivers.length} assigned
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              vendor.status === "Active"
                                ? "bg-green-500/10 text-green-400"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {vendor.status}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <ActionButton
                              title="View details"
                              onClick={() => setSelectedVendor(vendor)}
                              color="text-blue-400"
                            >
                              <Eye size={17} />
                            </ActionButton>
                            <ActionButton
                              title="Edit vendor"
                              onClick={() => openEditForm(vendor)}
                              color="text-yellow-400"
                            >
                              <Pencil size={17} />
                            </ActionButton>
                            <ActionButton
                              title="Activate or deactivate"
                              onClick={() => toggleStatus(vendor.id)}
                              color="text-green-400"
                            >
                              {vendor.status === "Active" ? (
                                <Ban size={17} />
                              ) : (
                                <CheckCircle size={17} />
                              )}
                            </ActionButton>
                            <ActionButton
                              title="Delete vendor"
                              onClick={() => deleteVendor(vendor.id)}
                              color="text-red-400"
                            >
                              <Trash2 size={17} />
                            </ActionButton>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Vendor Details */}
        {selectedVendor && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setSelectedVendor(null)}
          >
            <section
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gray-700 bg-gray-900 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold">Vendor Details</h2>
                <button
                  type="button"
                  onClick={() => setSelectedVendor(null)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-gray-800"
                >
                  <X size={21} />
                </button>
              </div>

              <h3 className="text-lg font-bold text-yellow-400">
                {selectedVendor.vendorName}
              </h3>

              <div className="mt-5 space-y-4 text-sm text-gray-300">
                <p><strong>Owner:</strong> {selectedVendor.ownerName}</p>
                <p className="flex items-center gap-2"><Phone size={17} /> {selectedVendor.phone}</p>
                <p className="flex items-center gap-2"><Mail size={17} /> {selectedVendor.email}</p>
                <p className="flex items-center gap-2"><MapPin size={17} /> {selectedVendor.address}, {selectedVendor.city}</p>
                <p><strong>Status:</strong> {selectedVendor.status}</p>
                <p><strong>Added on:</strong> {selectedVendor.createdAt}</p>
              </div>

              <div className="mt-7 border-t border-gray-800 pt-5">
                <h3 className="mb-3 flex items-center gap-2 font-bold">
                  <Users size={19} className="text-yellow-400" />
                  Connected Drivers
                </h3>

                {getAssignedDrivers(selectedVendor.id).length === 0 ? (
                  <p className="rounded-xl bg-gray-950 p-4 text-sm text-gray-500">
                    No drivers assigned to this vendor yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {getAssignedDrivers(selectedVendor.id).map((driver) => (
                      <div
                        key={driver.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-gray-800 bg-gray-950 p-3"
                      >
                        <div>
                          <p className="font-semibold">{driver.name}</p>
                          <p className="mt-1 text-xs text-gray-500">
                            {driver.phone} · {driver.vehicle}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-green-400">
                          Approved
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedVendor(null)}
                className="mt-7 w-full rounded-xl bg-yellow-400 py-3 font-bold text-gray-950 hover:bg-yellow-300"
              >
                Close
              </button>
            </section>
          </div>
        )}

        {/* Connected Drivers */}
        <section className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center gap-3">
            <Users className="text-yellow-400" size={25} />
            <h2 className="text-lg font-bold">Connected Drivers</h2>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            Approved drivers assigned by Admin will appear in each vendor's
            details. Vendors cannot change these assignments.
          </p>
        </section>
      </div>
    </main>
  );
}

function Stat({ label, value, color = "text-white" }) {
  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
      <p className="text-sm text-gray-400">{label}</p>
      <h2 className={`mt-2 text-3xl font-bold ${color}`}>{value}</h2>
    </div>
  );
}

function ActionButton({ children, title, onClick, color }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`rounded-lg p-2 hover:bg-gray-800 ${color}`}
    >
      {children}
    </button>
  );
}