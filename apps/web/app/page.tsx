import Image from "next/image";
import { MigrationSandbox } from "@/components/MigrationSandbox";
import { Shield, Workflow, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-blue-900/20 via-lime-500/5 to-transparent blur-3xl pointer-events-none" />

      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Project-icon"
            width={50}
            height={50}
            className="w-10 h-10 object-contain"
            priority
            unoptimized
          />
          <span className="font-bold text-lg tracking-tight text-white">Project-icon</span>
        </div>
        <a
          href="#sandbox"
          className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-all"
        >
          Launch Preview
        </a>
      </nav>

      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lime-500/10 border border-lime-500/20 text-lime-400 text-xs font-mono mb-8">
          <Zap className="w-3.5 h-3.5" /> Next-Gen Agentic SaaS Migration Engine
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Point Source. Point Target. <br />
          <span className="bg-gradient-to-r from-lime-400 via-blue-600 to-blue-400 bg-clip-text text-transparent">
            AI Relocates Your Work Automatically.
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Zero spreadsheet field mapping. Zero broken links. Project-icon inspects schemas, provisions target environments, and streams data self-healingly.
        </p>

        <div id="sandbox">
          <MigrationSandbox />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
            <div className="p-3 w-fit rounded-xl bg-lime-500/10 text-lime-400 mb-4">
              <Workflow className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Self-Healing Data Sync</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              When target API constraints change or edge cases hit, Project-icon&apos;s background agents resolve schema anomalies in real time without halting jobs.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
            <div className="p-3 w-fit rounded-xl bg-blue-900/20 text-blue-400 mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Automatic Provisioning</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Target projects, custom fields, status categories, and permissions are dynamically built using Atlassian Forge and platform APIs.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800">
            <div className="p-3 w-fit rounded-xl bg-lime-500/10 text-lime-400 mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Canonical Work Graph</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your source data transforms into a standardized, vendor-neutral graph structure—paving the way for ongoing cross-tool AI context.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-600">
        <p>© 2026 project-icon.com. Engineered for Enterprise Delivery Teams.</p>
      </footer>
    </main>
  );
}
