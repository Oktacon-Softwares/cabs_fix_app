import Link from "next/link";
import Image from "next/image";
import { LayoutDashboard, Store, Users, ArrowLeftRight, ArrowRight } from "lucide-react";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gray-950 px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        
<header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-gray-800 pb-6">
  <div>
    <div className="flex items-center gap-3">
      <Link href="/" className="flex items-center">
        <Image
          src="/logocabsfix.png"
          alt="CabsFix Logo"
          width={170}
          height={60}
          priority
          className="h-12 w-auto object-contain"
        />
      </Link>

      <span className="border-l border-gray-700 pl-3 text-xl font-bold text-white">
        Admin
      </span>
    </div>

    <p className="mt-2 text-sm text-gray-400">
      Admin Dashboard
    </p>
  </div>

  <Link
    href="/"
    className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 hover:border-yellow-400 hover:text-yellow-400"
  >
    Back to Website
  </Link>
</header>

        <section className="mb-8">
          <h2 className="text-3xl font-bold">Welcome, Admin!</h2>
          <p className="mt-2 text-gray-400">
            Manage vendors, drivers and their connections.
          </p>
        </section>

        <section className="grid gap-5 sm:grid-cols-2">
          <Link href="/admin/vendors" className="group rounded-2xl border border-gray-800 bg-gray-900 p-6 transition hover:border-yellow-400">
            <Store size={35} className="mb-5 text-yellow-400" />
            <h3 className="text-xl font-bold">Vendors</h3>
            <p className="mt-2 text-sm text-gray-400">Open vendor management.</p>
            <div className="mt-6 flex items-center gap-2 font-semibold text-yellow-400">
              Manage Vendors <ArrowRight size={18} />
            </div>
          </Link>

          <Link href="/admin/drivers" className="group rounded-2xl border border-gray-800 bg-gray-900 p-6 transition hover:border-yellow-400">
            <Users size={35} className="mb-5 text-yellow-400" />
            <h3 className="text-xl font-bold">Drivers</h3>
            <p className="mt-2 text-sm text-gray-400">Open driver management.</p>
            <div className="mt-6 flex items-center gap-2 font-semibold text-yellow-400">
              Manage Drivers <ArrowRight size={18} />
            </div>
          </Link>
        </section>

        <section className="mt-8 rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center gap-3">
            <ArrowLeftRight className="text-yellow-400" size={28} />
            <h3 className="text-xl font-bold">Vendor - Driver Connection</h3>
          </div>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            Connect vendors with drivers and manage their relationships from one place.
            The assignment functionality will be added when the requirements are finalized.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Link href="/admin/vendors" className="rounded-xl bg-gray-800 p-4 hover:bg-gray-700">
              <span className="font-semibold">Vendors</span>
              <p className="mt-1 text-xs text-gray-400">View vendor page</p>
            </Link>
            <Link href="/admin/drivers" className="rounded-xl bg-gray-800 p-4 hover:bg-gray-700">
              <span className="font-semibold">Drivers</span>
              <p className="mt-1 text-xs text-gray-400">View driver page</p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}