/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";

interface DashboardCardProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function DashboardCard({ title, icon, children, className, delay = 0 }: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={cn(
        "bg-white rounded-3xl p-6 border border-gray-100 shadow-sm shadow-blue-100/20 flex flex-col gap-4",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
          {icon}
        </div>
        <h3 className="font-bold text-gray-900 tracking-tight">{title}</h3>
      </div>
      <div className="flex-1">
        {children}
      </div>
    </motion.div>
  );
}
