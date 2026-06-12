/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RecommendationPath, StudentProfile } from '../types';
import { Award, Briefcase, ChevronRight, Copy, Check, Sparkles, GraduationCap, ArrowRight, BookOpen, UserCheck, RefreshCw } from 'lucide-react';

interface CareerReportProps {
  paths: RecommendationPath[];
  student: StudentProfile;
  onDirectAccess?: (pathId: string) => void;
}

export default function CareerReport({ paths, student, onDirectAccess }: CareerReportProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePathwayId, setActivePathwayId] = useState<string | null>(null);

  // Copy pathway plain text to clipboard
  const handleCopyPath = (path: RecommendationPath) => {
    const text = `Academic Career Pathway:
🎓 Course: ${path.course.name} (${path.course.description})
🏆 Certification: ${path.certification.name} (${path.certification.description})
💰 Scholarship: ${path.scholarship.name} (${path.scholarship.description})
🚀 Placement: ${path.placement.name} (${path.placement.description})`;
    
    navigator.clipboard.writeText(text);
    setCopiedId(path.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  // Auto select first pathway if nothing active
  const selectedPathId = activePathwayId || (paths.length > 0 ? paths[0].id : null);
  const activePath = paths.find(p => p.id === selectedPathId);

  return (
    <div id="personalized-career-report" className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-155">
      
      {/* List of recommended pathways */}
      <div className="md:col-span-1 p-6 space-y-4">
        <div className="border-b border-gray-100 pb-3">
          <span className="text-[9px] font-extrabold text-indigo-600 uppercase tracking-widest bg-indigo-55 px-2 py-0.5 rounded-full">
            Backtracking Results ({paths.length})
          </span>
          <h3 className="text-base font-bold text-gray-900 tracking-tight mt-1 flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
            Recommended Career Paths
          </h3>
          <p className="text-[11px] text-gray-500 mt-1">
            Combinations mapping Courses, Certifications, Scholarships & Placement Opportunities.
          </p>
        </div>

        {paths.length === 0 ? (
          <div className="text-center py-12 text-gray-400 space-y-3">
            <div className="h-12 w-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
              <RefreshCw className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-700">No Career Pathways Unlocked</p>
              <p className="text-[10px] text-gray-400 px-4 mt-1 leading-snug">
                Every dynamic combination was pruned by the current performance filters or active backlogs.
              </p>
            </div>
            
            {/* Guide to unlock paths card */}
            <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-lg text-left text-rose-800 text-[10px] space-y-1">
              <p className="font-bold text-rose-800">Alternative Options suggestions:</p>
              <ul className="list-disc pl-3.5 space-y-0.5 text-[9.5px]">
                {student.arrears > 0 && <li>Clear backlogs/arrears (it immediately blocks many placements).</li>}
                {student.attendance < 80 && <li>Increase attendance rating to at least 80%+.</li>}
                {student.programming < 75 && <li>Boost Programming proficiency mark to 80+.</li>}
                {student.percentage < 75 && <li>Increase cumulative percentage above 75%.</li>}
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
            {paths.map((path) => {
              const isActive = path.id === selectedPathId;
              return (
                <button
                  key={path.id}
                  id={`pathway-btn-${path.id}`}
                  onClick={() => setActivePathwayId(path.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50/60 border-indigo-200 shadow-2xs'
                      : 'bg-white border-gray-150 hover:bg-gray-50'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <span className="text-[9px] font-bold text-gray-400 font-mono">
                      PATHWAY {path.id.toUpperCase()}
                    </span>
                    <h4 className="text-xs font-bold text-gray-800 truncate tracking-tight">
                      🎓 {path.course.name} Specialist
                    </h4>
                    
                    {/* Tiny nodes trail */}
                    <div className="flex items-center gap-1 text-[9.5px] text-gray-400 truncate mt-1">
                      <span className="truncate">{path.certification.name}</span>
                      <ChevronRight className="h-2 w-2 flex-shrink-0" />
                      <span className="truncate text-gray-500">{path.placement.name}</span>
                    </div>
                  </div>
                  <ChevronRight className={`h-4 w-4 flex-shrink-0 text-gray-450 transition-transform ${isActive ? 'translate-x-1 text-indigo-600' : ''}`} />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Pathway timeline report explorer */}
      <div className="md:col-span-2 p-6 space-y-6 flex flex-col justify-between">
        {activePath ? (
          <>
            <div className="space-y-4">
              
              {/* Header */}
              <div className="flex justify-between items-start border-b border-gray-100 pb-4 gap-4">
                <div>
                  <span className="text-[9.5px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full inline-block">
                    Verified Pathway Matches
                  </span>
                  <h3 className="text-lg font-extrabold text-gray-900 tracking-tight mt-1.5 flex items-center gap-1.5">
                    <UserCheck className="h-5 w-5 text-indigo-600" />
                    Specialist Pathway Report & Action Guide
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Designed for <span className="font-bold text-gray-700">{student.name}</span> based on backtracking tree solutions.
                  </p>
                </div>
                
                {/* Copy / Action button */}
                <button
                  id={`copy-path-${activePath.id}`}
                  onClick={() => handleCopyPath(activePath)}
                  className="p-2 border border-gray-200 text-gray-500 hover:text-indigo-600 hover:border-indigo-200 rounded-lg transition-colors cursor-pointer"
                  title="Copy pathway description"
                >
                  {copiedId === activePath.id ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Graphical Steps Flowchart list */}
              <div id="pathway-journey-flowchart" className="space-y-4">
                
                {/* Step 1: Course */}
                <div className="flex gap-4 relative">
                  <div className="absolute left-4 top-8 bottom-[-16px] w-[2px] bg-gradient-to-b from-indigo-500 to-teal-500" />
                  <div className="p-2 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full h-9 w-9 flex items-center justify-center font-bold text-xs ring-4 ring-indigo-50 flex-shrink-0">
                    1
                  </div>
                  <div className="space-y-1 pt-1 flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                        Academic Specialization (Course)
                      </h4>
                      <span className="text-[8px] font-black uppercase tracking-wider text-indigo-500 bg-indigo-50/50 px-1.5 py-0.5 rounded-sm">
                        Course Slot
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-950">{activePath.course.name}</p>
                    <p className="text-[11px] text-gray-550 leading-relaxed">{activePath.course.description}</p>
                  </div>
                </div>

                {/* Step 2: Certification */}
                <div className="flex gap-4 relative">
                  <div className="absolute left-4 top-8 bottom-[-16px] w-[2px] bg-gradient-to-b from-teal-500 to-amber-500" />
                  <div className="p-2 bg-teal-50 border border-teal-100 text-teal-700 rounded-full h-9 w-9 flex items-center justify-center font-bold text-xs ring-4 ring-teal-50 flex-shrink-0">
                    2
                  </div>
                  <div className="space-y-1 pt-1 flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5 text-teal-500" />
                        Industry Endorsement (Certification)
                      </h4>
                      <span className="text-[8px] font-black uppercase tracking-wider text-teal-500 bg-teal-50/50 px-1.5 py-0.5 rounded-sm">
                        Certification Slot
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-950">{activePath.certification.name}</p>
                    <p className="text-[11px] text-gray-550 leading-relaxed">{activePath.certification.description}</p>
                  </div>
                </div>

                {/* Step 3: Scholarship */}
                <div className="flex gap-4 relative">
                  <div className="absolute left-4 top-8 bottom-[-16px] w-[2px] bg-gradient-to-b from-amber-500 to-purple-500" />
                  <div className="p-2 bg-amber-50 border border-amber-100 text-amber-700 rounded-full h-9 w-9 flex items-center justify-center font-bold text-xs ring-4 ring-amber-50 flex-shrink-0">
                    3
                  </div>
                  <div className="space-y-1 pt-1 flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
                        <GraduationCap className="h-3.5 w-3.5 text-amber-500" />
                        Financial Sponsorship (Scholarship)
                      </h4>
                      <span className="text-[8px] font-black uppercase tracking-wider text-amber-600 bg-amber-50/50 px-1.5 py-0.5 rounded-sm">
                        Scholarship Slot
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-950">{activePath.scholarship.name}</p>
                    <p className="text-[11px] text-gray-550 leading-relaxed">{activePath.scholarship.description}</p>
                  </div>
                </div>

                {/* Step 4: Placement */}
                <div className="flex gap-4">
                  <div className="p-2 bg-purple-50 border border-purple-100 text-purple-700 rounded-full h-9 w-9 flex items-center justify-center font-bold text-xs ring-4 ring-purple-50 flex-shrink-0">
                    4
                  </div>
                  <div className="space-y-1 pt-1 flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-gray-800 tracking-tight flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-purple-500" />
                        Employment & Placement Outlet
                      </h4>
                      <span className="text-[8px] font-black uppercase tracking-wider text-purple-500 bg-purple-50/50 px-1.5 py-0.5 rounded-sm">
                        Placement Slot
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-gray-950">{activePath.placement.name}</p>
                    <p className="text-[11px] text-gray-550 leading-relaxed">{activePath.placement.description}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Simulated report signature */}
            <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] text-gray-400 gap-2">
              <p>Generated by Academic Opportunity Decision Engine v1.0.4 • DFS Backtracking Model</p>
              {onDirectAccess ? (
                <button
                  id="btn-direct-access-link"
                  type="button"
                  onClick={() => onDirectAccess(activePath.id)}
                  className="flex items-center gap-1.5 font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-150 px-2.5 py-1 rounded-md transition-all cursor-pointer"
                >
                  <span>Locate & Visualize Solution Path</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <div className="flex items-center gap-1 font-semibold text-indigo-600">
                  <span>Direct Access Confirmed</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col justify-center items-center text-center h-full text-gray-400 gap-2 p-6">
            <GraduationCap className="h-10 w-10 text-gray-300" />
            <p className="font-semibold text-sm">Select an unlocked pathway on the left</p>
            <p className="text-[11px] text-gray-400 max-w-sm">
              If pathways list is blank, adjust individual marks or decrease backlogs in the Student Academic Profile to discover valid matches.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
