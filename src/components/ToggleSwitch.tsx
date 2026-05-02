/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from "@/src/lib/utils";
import { Shield, ShieldAlert } from "lucide-react";

interface ToggleSwitchProps {
  enabled: boolean;
  onToggle: (val: boolean) => void;
  label?: string;
}

export default function ToggleSwitch({ enabled, onToggle, label }: ToggleSwitchProps) {
  return (
    <div className="flex flex-col gap-3">
      {label && <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">{label}</label>}
      <button
        onClick={() => onToggle(!enabled)}
        className={cn(
          "relative w-full h-20 rounded-3xl p-2 transition-all flex items-center justify-between overflow-hidden group shadow-lg",
          enabled 
            ? "bg-blue-600 text-white shadow-blue-200" 
            : "bg-gray-100 text-gray-400 shadow-none border border-gray-200"
        )}
      >
        <div className="flex items-center gap-4 px-4 z-10">
          <div className={cn(
            "w-10 h-10 rounded-2xl flex items-center justify-center transition-colors",
            enabled ? "bg-white/20" : "bg-gray-200"
          )}>
            {enabled ? <Shield size={22} /> : <ShieldAlert size={22} />}
          </div>
          <div className="flex flex-col items-start leading-tight">
            <span className="font-bold text-lg">{enabled ? "Sharing Active" : "Sharing Paused"}</span>
            <span className="text-xs font-semibold opacity-80">
              {enabled ? "Doctors can view your timeline" : "Access currently restricted"}
            </span>
          </div>
        </div>
        
        <div className={cn(
          "w-12 h-6 rounded-full relative transition-colors z-10 mr-2",
          enabled ? "bg-white/40" : "bg-gray-300"
        )}>
          <div className={cn(
            "absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm",
            enabled ? "left-7" : "left-1"
          )} />
        </div>

        {/* Glossy overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/10 opacity-0 group-active:opacity-100 transition-opacity" />
      </button>
    </div>
  );
}
