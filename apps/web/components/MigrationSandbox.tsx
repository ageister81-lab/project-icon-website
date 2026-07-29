"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Cpu, RefreshCw, Zap } from "lucide-react";

type Platform = "JIRA_CLOUD" | "AZURE_DEVOPS" | "TRELLO" | "SERVICENOW";

export function MigrationSandbox() {
  const [source, setSource] = useState<Platform>("AZURE_DEVOPS");
  const [target, setTarget] = useState<Platform>("JIRA_CLOUD");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [blueprintGenerated, setBlueprintGenerated] = useState(false);

  const handleSimulate = () => {
    setIsAnalyzing(true);
    setBlueprintGenerated(false);

    setTimeout(() => {
      setIsAnalyzing(false);
      setBlueprintGenerated(true);
    }, 1800);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-12 p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-lime-500/10 text-lime-400 border border-lime-500/20">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Live AI Mapping Sandbox</h3>
            <p className="text-sm text-slate-400">Select source and target systems to preview autonomous provisioning</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono bg-lime-500/10 text-lime-400 border border-lime-500/20">
          Agent Status: Ready
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center my-8">
        <div className="md:col-span-2 space-y-2">
          <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Source Platform</label>
          <select
            value={source}
            onChange={(e) => setSource(e.target.value as Platform)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-lime-500 transition-colors"
          >
            <option value="AZURE_DEVOPS">Azure DevOps Boards</option>
            <option value="TRELLO">Trello Workspaces</option>
            <option value="SERVICENOW">ServiceNow ITBM</option>
            <option value="JIRA_CLOUD">Jira Cloud (DC/Server)</option>
          </select>
        </div>

        <div className="flex justify-center my-2 md:my-0">
          <div className="p-3 rounded-full bg-slate-800 border border-slate-700 text-slate-400">
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Target Destination</label>
          <select
            value={target}
            onChange={(e) => setTarget(e.target.value as Platform)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-lime-500 transition-colors"
          >
            <option value="JIRA_CLOUD">Jira Cloud (Target Site)</option>
            <option value="AZURE_DEVOPS">Azure DevOps</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleSimulate}
        disabled={isAnalyzing}
        className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-lime-500 to-blue-900 hover:from-lime-400 hover:to-blue-800 text-slate-950 font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-lime-500/20 disabled:opacity-50"
      >
        {isAnalyzing ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin" />
            Analyzing Schemas & Constructing Blueprint...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Generate Migration Blueprint
          </>
        )}
      </button>

      {blueprintGenerated && (
        <div className="mt-8 p-6 rounded-xl bg-slate-950/90 border border-lime-500/30 animate-in fade-in duration-300">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2 text-lime-400">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-semibold text-sm">AI Schema Blueprint Generated</span>
            </div>
            <span className="text-xs font-mono text-slate-400">Confidence: 98.4%</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-xs font-mono">
            <div className="p-3 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-500 block">Identified Entities</span>
              <span className="text-white font-bold text-sm">1,240 Items</span>
            </div>
            <div className="p-3 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-500 block">Custom Fields Mapped</span>
              <span className="text-lime-400 font-bold text-sm">24 / 24 Auto-Mapped</span>
            </div>
            <div className="p-3 rounded bg-slate-900 border border-slate-800">
              <span className="text-slate-500 block">Provisioning Strategy</span>
              <span className="text-lime-400 font-bold text-sm">Forge API Native</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
