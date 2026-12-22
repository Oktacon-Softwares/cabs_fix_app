import Link from "next/link";
import { Users, ArrowLeft, Store } from "lucide-react";

export default function DriversPage() {
  return (
    <main className="min-h-screen bg-gray-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/admin" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400">
          <ArrowLeft size={18} /> Back to Admin
        </Link>

        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-xl bg-gray-900 p-4">
            <Users size={32} className="text-yellow-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Driver Management</h1>
            <p className="mt-1 text-sm text-gray-400">Manage your CabsFix drivers.</p>
          </div>
        </div>

        <section className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Drivers</h2>
              <p className="mt-2 text-sm text-gray-400">
                Driver details and management tools will appear here.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl bg-yellow-400 px-5 py-3 font-bold text-gray-950 opacity-60"
              title="Driver creation will be added later"
            >
              + Add Driver
            </button>
          </div>

          <div className="mt-8 rounded-xl border border-dashed border-gray-700 py-12 text-center">
            <Users size={38} className="mx-auto text-gray-600" />
            <p className="mt-4 font-semibold text-gray-300">No drivers added yet</p>
            <p className="mt-2 text-sm text-gray-500">
              Driver information will be displayed here.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center gap-3">
            <Store className="text-yellow-400" size={25} />
            <h2 className="text-lg font-bold">Connected Vendor</h2>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            The vendor assigned to each driver will be displayed here once the connection system is implemented.
          </p>
        </section>
      </div>
    </main>
  );
}