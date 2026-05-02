/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MedicalRecord, RecordType } from "@/src/types";
import { format } from "date-fns";
import { FileText, ClipboardList, ExternalLink, Calendar, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

interface TimelineListProps {
  records: MedicalRecord[];
  isLoading?: boolean;
}

export default function TimelineList({ records, isLoading }: TimelineListProps) {
  const [filter, setFilter] = useState<RecordType | "all">("all");

  const filteredRecords = records.filter(r => filter === "all" || r.type === filter);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-24 bg-gray-100 rounded-3xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (records.length === 0) {
    return (
      <div className="text-center py-12 px-4 space-y-4">
        <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center mx-auto">
          <Search size={32} />
        </div>
        <div>
          <p className="font-bold text-gray-900">No records found</p>
          <p className="text-sm text-gray-500">Your health records will appear here after upload.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
            filter === "all" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          )}
        >
          All
        </button>
        <button
          onClick={() => setFilter(RecordType.PRESCRIPTION)}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
            filter === RecordType.PRESCRIPTION ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600 hover:bg-blue-100"
          )}
        >
          Prescriptions
        </button>
        <button
          onClick={() => setFilter(RecordType.REPORT)}
          className={cn(
            "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
            filter === RecordType.REPORT ? "bg-purple-600 text-white" : "bg-purple-50 text-purple-600 hover:bg-purple-100"
          )}
        >
          Reports
        </button>
      </div>

      <div className="relative space-y-4">
        {/* Vertical Line */}
        <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-gray-100 hidden sm:block" />

        {filteredRecords.map((record) => (
          <div key={record.id} className="relative flex items-start gap-4 p-4 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all group">
            <div className={cn(
              "w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 z-10",
              record.type === RecordType.PRESCRIPTION ? "bg-blue-600 text-white shadow-blue-100" : "bg-purple-600 text-white shadow-purple-100"
            )}>
              {record.type === RecordType.PRESCRIPTION ? <ClipboardList size={24} /> : <FileText size={24} />}
            </div>
            
            <div className="flex-1 min-w-0 py-1">
              <div className="flex items-center gap-2 mb-1">
                <span className={cn(
                  "px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider",
                  record.type === RecordType.PRESCRIPTION ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"
                )}>
                  {record.type}
                </span>
                <div className="flex items-center gap-1 text-[10px] font-bold text-gray-400">
                  <Calendar size={12} />
                  <span>{format(record.createdAt?.toDate() || new Date(), "MMM dd, yyyy")}</span>
                </div>
              </div>
              <p className="font-bold text-gray-900 truncate">{record.fileName}</p>
            </div>

            <a
              href={record.fileURL}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
