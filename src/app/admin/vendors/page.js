import Link from "next/link";
import { Store, ArrowLeft, Users } from "lucide-react";

export default function VendorsPage() {
  return (
    <main className="min-h-screen bg-gray-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/admin" className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400">
          <ArrowLeft size={18} /> Back to Admin
        </Link>

        <div className="mb-8 flex items-center gap-4">
          <div className="rounded-xl bg-gray-900 p-4">
            <Store size={32} className="text-yellow-400" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Vendor Management</h1>
            <p className="mt-1 text-sm text-gray-400">Manage your CabsFix vendors.</p>
          </div>
        </div>

        <section className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Vendors</h2>
              <p className="mt-2 text-sm text-gray-400">
                Vendor details and management tools will appear here.
              </p>
            </div>
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl bg-yellow-400 px-5 py-3 font-bold text-gray-950 opacity-60"
              title="Vendor creation will be added later"
            >
              + Add Vendor
            </button>
          </div>

          <div className="mt-8 rounded-xl border border-dashed border-gray-700 py-12 text-center">
            <Store size={38} className="mx-auto text-gray-600" />
            <p className="mt-4 font-semibold text-gray-300">No vendors added yet</p>
            <p className="mt-2 text-sm text-gray-500">
              Vendor information will be displayed here.
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center gap-3">
            <Users className="text-yellow-400" size={25} />
            <h2 className="text-lg font-bold">Connected Drivers</h2>
          </div>
          <p className="mt-3 text-sm text-gray-400">
            Drivers assigned to each vendor will be displayed here once the connection system is implemented.
          </p>
        </section>
      </div>
    </main>
  );
}