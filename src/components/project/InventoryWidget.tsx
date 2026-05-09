
"use client";

import { Progress } from "@/components/ui/progress";
import { ProjectBHK } from "@/lib/projects-data";
import { cn } from "@/lib/utils";

interface InventoryWidgetProps {
  inventory: ProjectBHK[];
  className?: string;
}

export default function InventoryWidget({ inventory, className }: InventoryWidgetProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
        BHK Inventory Breakdown
      </h4>
      <div className="grid grid-cols-1 gap-3">
        {inventory.map((item, i) => {
          const soldPercentage = Math.round((item.sold / item.total) * 100);
          return (
            <div key={i} className="space-y-1.5 p-3 rounded-xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-md transition-all">
              <div className="flex justify-between items-center text-[10px] font-bold">
                <span className="text-slate-900">{item.type} ({item.area})</span>
                <span className={cn(
                  "px-1.5 py-0.5 rounded-md",
                  item.available < 5 ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-600"
                )}>
                  {item.available} Left
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[8px] font-black uppercase text-slate-400">
                  <span>Sold: {item.sold}</span>
                  <span>{soldPercentage}% Occupied</span>
                </div>
                <Progress value={soldPercentage} className="h-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
