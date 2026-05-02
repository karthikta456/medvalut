/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { RecordType } from "@/src/types";
import { Upload, FileText, ClipboardList, X, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

interface FileUploadProps {
  onUpload: (file: File, type: RecordType) => Promise<void>;
}

export default function FileUpload({ onUpload }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<RecordType>(RecordType.PRESCRIPTION);
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (selected.size > 10 * 1024 * 1024) {
        setError("File size must be under 10MB");
        return;
      }
      setFile(selected);
      setError("");
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      setFile(dropped);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setError("");
    try {
      await onUpload(file, type);
      setIsSuccess(true);
      setFile(null);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <button
          onClick={() => setType(RecordType.PRESCRIPTION)}
          className={cn(
            "flex-1 flex flex-col items-center gap-2 p-4 rounded-3xl border-2 transition-all",
            type === RecordType.PRESCRIPTION 
              ? "bg-blue-50 border-blue-600 text-blue-600" 
              : "bg-gray-50 border-transparent text-gray-400"
          )}
        >
          <ClipboardList size={32} />
          <span className="font-bold text-sm">Prescription</span>
        </button>
        <button
          onClick={() => setType(RecordType.REPORT)}
          className={cn(
            "flex-1 flex flex-col items-center gap-2 p-4 rounded-3xl border-2 transition-all",
            type === RecordType.REPORT 
              ? "bg-blue-50 border-blue-600 text-blue-600" 
              : "bg-gray-50 border-transparent text-gray-400"
          )}
        >
          <FileText size={32} />
          <span className="font-bold text-sm">Report</span>
        </button>
      </div>

      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={cn(
          "relative min-h-[200px] border-2 border-dashed rounded-3xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer",
          file ? "border-blue-600 bg-blue-50/50" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"
        )}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,image/*"
        />

        <AnimatePresence mode="wait">
          {file ? (
            <motion.div
              key="file-info"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 shadow-lg shadow-blue-200">
                <FileText size={32} />
              </div>
              <p className="font-bold text-gray-900 mb-1">{file.name}</p>
              <p className="text-sm font-medium text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setFile(null);
                }}
                className="mt-4 text-xs font-bold text-red-500 uppercase tracking-wider hover:underline"
              >
                Remove File
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="upload-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-2"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-400 mx-auto">
                <Upload size={32} />
              </div>
              <p className="font-bold text-gray-900">Drag & Drop or Click to Upload</p>
              <p className="text-sm font-medium text-gray-400">PDF or Image (Max 10MB)</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {error && <p className="text-center text-red-500 text-sm font-medium">{error}</p>}

      <button
        onClick={handleUpload}
        disabled={!file || isUploading}
        className={cn(
          "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg",
          isSuccess 
            ? "bg-green-500 text-white shadow-green-200" 
            : "bg-blue-600 text-white shadow-blue-200 hover:bg-blue-700",
          (!file || isUploading) && "opacity-50 pointer-events-none"
        )}
      >
        {isUploading ? (
          <>
            <Loader2 className="animate-spin" size={24} />
            <span>Uploading...</span>
          </>
        ) : isSuccess ? (
          <>
            <CheckCircle2 size={24} />
            <span>Success! Record Saved</span>
          </>
        ) : (
          <>
            <Upload size={20} />
            <span>Save to MedVault</span>
          </>
        )}
      </button>
    </div>
  );
}
