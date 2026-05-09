
"use client";

import { Progress } from "@/components/ui/progress";
import { ConstructionMilestone } from "@/lib/projects-data";
import { cn } from "@/lib/utils";
import { Check, Clock, Calendar } from "lucide-react";

interface ProjectConstructionTrackerProps {
  milestones: ConstructionMilestone[];
  className?: string;
}

export default function ProjectConstructionTracker({ milestones, className }: ProjectConstructionTrackerProps) {
  return (
    <div className={cn("space-y-8", className)}>
      <div className="flex justify-between items-center px-2">
         <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Construction Timeline</h3>
         <Badge className="bg-emerald-50 text-emerald-700 border-none font-black text-[10px] px-3">Live Progress Audit</Badge>
      </div>
      
      <div className="relative pl-8 space-y-10">
        <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-slate-100" />
        {milestones.map((mile, i) => (
          <div key={i} className="relative group">
            <div className={cn(
              "absolute -left-[30px] top-0 w-8 h-8 rounded-xl flex items-center justify-center z-10 border-4 border-white shadow-md transition-all",
              mile.status === 'Completed' ? "bg-emerald-500 text-white" : 
              mile.status === 'Ongoing' ? "bg-primary text-white animate-pulse" : 
              "bg-slate-100 text-slate-400"
            )}>
              {mile.status === 'Completed' ? <Check className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
            </div>
            
            <div className="space-y-3 p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm group-hover:shadow-md transition-all">
               <div className="flex justify-between items-center">
                  <h4 className={cn(
                    "text-sm font-black uppercase tracking-tight",
                    mile.status === 'Completed' ? "text-slate-900" : "text-slate-500"
                  )}>{mile.stage}</h4>
                  <Badge variant="outline" className="text-[8px] font-black uppercase border-slate-100">{mile.status}</Badge>
               </div>
               <div className="space-y-2">
                  <div className="flex justify-between text-[9px] font-black uppercase">
                     <span className="text-slate-400">Milestone Progress</span>
                     <span className="text-primary">{mile.progress}%</span>
                  </div>
                  <Progress value={mile.progress} className="h-1.5" />
               </div>
               <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase">
                  <Calendar className="w-3.5 h-3.5 text-primary opacity-50" /> {mile.date}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
