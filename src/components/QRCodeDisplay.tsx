/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QRCodeSVG } from "qrcode.react";
import { motion } from "motion/react";
import { QrCode, Share2 } from "lucide-react";

interface QRCodeDisplayProps {
  patientId: string;
  patientName: string;
}

export default function QRCodeDisplay({ patientId, patientName }: QRCodeDisplayProps) {
  // Generate URL for doctor view
  const shareUrl = `${window.location.origin}/doctor/patient/${patientId}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `MedVault: ${patientName}'s Health Records`,
          url: shareUrl,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      // Fallback: Copy to clipboard
      await navigator.clipboard.writeText(shareUrl);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="bg-white p-6 rounded-3xl shadow-xl shadow-blue-100/50 border border-gray-100 relative group transition-all">
        <QRCodeSVG
          value={shareUrl}
          size={200}
          level="H"
          includeMargin={true}
          imageSettings={{
            src: "/favicon.ico",
            x: undefined,
            y: undefined,
            height: 40,
            width: 40,
            excavate: true,
          }}
        />
        <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
      </div>

      <div className="text-center space-y-1">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Private Access Key</p>
        <p className="text-sm font-semibold text-gray-600 break-all px-4">{patientId}</p>
      </div>

      <button
        onClick={handleShare}
        className="flex items-center gap-2 px-6 py-3 bg-blue-50 text-blue-600 rounded-2xl font-bold text-sm hover:bg-blue-100 transition-colors"
      >
        <Share2 size={18} />
        <span>Share Access Link</span>
      </button>
    </div>
  );
}
