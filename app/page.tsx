import Link from "next/link";
import { FileCode2, Users2, ShieldAlert, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden bg-slate-900 text-white min-h-screen">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Real-time collaboration, <span className="text-blue-500">Secured</span>.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            A production-ready platform featuring structural document isolation, fully version-tracked 
            audit structures, safe SQL builders, and path-traversal secure file rendering.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Link
              href="/login"
              className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
            >
              Sign In to Hub
            </Link>
            <Link href="/signup" className="text-sm font-semibold leading-6 text-slate-200">
              Create an Account <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="grid grid-cols-2 gap-4 max-w-lg">
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <Users2 className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="font-semibold text-white">Secure Workspaces</h3>
              <p className="text-sm text-slate-400 mt-2">Team logical boundary isolation backed by PostgreSQL constraints.</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <FileCode2 className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="font-semibold text-white">Full Version Trace</h3>
              <p className="text-sm text-slate-400 mt-2">Track every historic change block seamlessly in isolation.</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <ShieldAlert className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="font-semibold text-white">Active Protections</h3>
              <p className="text-sm text-slate-400 mt-2">Zero-trust routing and secure validation wrappers prevent external exploits.</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
              <Zap className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="font-semibold text-white">High Efficiency</h3>
              <p className="text-sm text-slate-400 mt-2">Tailwind styled layouts and fast NextJS static page rendering.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
