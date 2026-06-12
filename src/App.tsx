/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { runBacktracking } from './backtrackingEngine';
import { StudentProfile } from './types';
import StudentProfileForm from './components/StudentProfileForm';
import ReportCard from './components/ReportCard';
import BacktrackingTree from './components/BacktrackingTree';
import CareerReport from './components/CareerReport';
import {
  GraduationCap,
  Sliders,
  FileText,
  Activity,
  Briefcase,
  HelpCircle,
  TrendingUp,
  Award,
  Zap,
  Info
} from 'lucide-react';

const INITIAL_PROFILE: StudentProfile = {
  name: 'Elena Rostova',
  percentage: 82,
  programming: 88,
  mathematics: 79,
  networks: 72,
  attendance: 90,
  arrears: 0,
  skills: ['Python', 'Data Analysis', 'Development'],
  income: 35000,
};

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(INITIAL_PROFILE);
  const [activeTab, setActiveTab] = useState<'profile' | 'tree' | 'report'>('profile');
  const [showHowItWorks, setShowHowItWorks] = useState<boolean>(true);
  const [selectedPathForDirectAccess, setSelectedPathForDirectAccess] = useState<string | null>(null);

  const handleDirectAccess = (pathId: string) => {
    setSelectedPathForDirectAccess(pathId);
    setActiveTab('tree');
  };

  // Run Backtracking dynamically on profile change
  const backtrackingResult = useMemo(() => {
    return runBacktracking(profile);
  }, [profile]);

  const {
    successfulPaths,
    rootNode,
    trace,
    allEligibleCourses,
    allEligibleCertifications,
    allEligibleScholarships,
    allEligiblePlacements,
  } = backtrackingResult;

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Top Banner Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/10">
              <GraduationCap className="h-6 w-6 stroke-[2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black tracking-tight text-gray-900 leading-tight">
                  Academic Opportunity Explorer
                </h1>
                <span className="bg-emerald-50 text-emerald-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-100 uppercase tracking-widest hidden sm:inline-block">
                  DFS Backtracking v1.0
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                Pruned Recursive Decision Trees for Career &amp; Scholarship Matchmaking
              </p>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="flex items-center gap-4 text-xs font-semibold">
            {/* Unlocked Paths Count Badge */}
            <div className="bg-indigo-50 border border-indigo-150 rounded-xl p-2 px-3 flex items-center gap-2">
              <Zap className="h-4 w-4 text-indigo-600 fill-indigo-250 animate-pulse" />
              <div>
                <span className="text-[10px] text-gray-400 block font-normal uppercase">Paths Unlocked</span>
                <span className="text-indigo-800 font-extrabold text-sm">{successfulPaths.length} matches</span>
              </div>
            </div>
            
            {/* Eligible Course Ratio Badge */}
            <div className="bg-teal-50 border border-teal-150 rounded-xl p-2 px-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-teal-600" />
              <div>
                <span className="text-[10px] text-gray-400 block font-normal uppercase">Baseline Course matches</span>
                <span className="text-teal-800 font-extrabold text-sm">{allEligibleCourses.length} Eligible</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Interactive "How it Works" informative expandable banner */}
        {showHowItWorks && (
          <div id="how-it-works-banner" className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-indigo-100 p-5 rounded-2xl shadow-sm border border-indigo-950 relative overflow-hidden">
            
            {/* Background design accents */}
            <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
              <GraduationCap className="h-40 w-40" />
            </div>

            <div className="flex justify-between items-start">
              <div className="space-y-2 max-w-4xl">
                <span className="text-[9px] font-black uppercase tracking-widest text-indigo-300 bg-indigo-800 px-2.5 py-0.5 rounded-full inline-block">
                  Recursion Architecture
                </span>
                <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-indigo-300" />
                  How the Backtracking Exploration Model Works
                </h2>
                <p className="text-xs text-indigo-100/90 leading-relaxed font-normal">
                  Our system evaluates academic pathways by layering recursively:{' '}
                  <span className="font-bold text-white">Course Selection</span> ➔{' '}
                  <span className="font-bold text-white">Certification Compatibility</span> ➔{' '}
                  <span className="font-bold text-white">Scholarship Qualifications</span> ➔{' '}
                  <span className="font-bold text-white">Placements Outcomes</span>.
                </p>
                <p className="text-xs text-indigo-100/90 leading-relaxed">
                  As it expands nodes along each trail, it matches cumulative marks, percentage, backlogs (arrears), attendance, and student skills. If a single requirement checks out false, it immediately <span className="font-bold text-rose-300 text-xs">prunes the entire branch (✘)</span> and recursively <span className="font-bold text-indigo-300 underline">backtracks</span> to evaluate alternative combinations - avoiding useless calculations.
                </p>
              </div>

              {/* Close button */}
              <button
                id="close-how-it-works"
                onClick={() => setShowHowItWorks(false)}
                className="text-xs font-bold text-indigo-300 hover:text-white bg-indigo-800 hover:bg-indigo-750 px-2.5 py-1 rounded-md transition-colors cursor-pointer"
              >
                Hide
              </button>
            </div>
          </div>
        )}

        {/* Tab-driven layout triggers */}
        <div id="dashboard-navbar" className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-2 border border-gray-200 rounded-2xl shadow-2xs">
          
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            
            {/* Tab 1: Profile Configurator */}
            <button
              id="tab-btn-profile"
              onClick={() => setActiveTab('profile')}
              className={`p-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition-all w-full sm:w-auto cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-indigo-600 text-white shadow-sm font-bold scale-102'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Sliders className="h-4 w-4" />
              Profile & Transcript
            </button>

            {/* Tab 2: Decision Tree Visualizer */}
            <button
              id="tab-btn-tree"
              onClick={() => setActiveTab('tree')}
              className={`p-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition-all w-full sm:w-auto cursor-pointer ${
                activeTab === 'tree'
                  ? 'bg-indigo-600 text-white shadow-sm font-bold scale-102'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Activity className="h-4 w-4" />
              Pruning Decision Tree
            </button>

            {/* Tab 3: Career Report card */}
            <button
              id="tab-btn-report"
              onClick={() => setActiveTab('report')}
              className={`p-2 px-4 rounded-xl text-xs font-bold flex items-center gap-2 transition-all w-full sm:w-auto cursor-pointer ${
                activeTab === 'report'
                  ? 'bg-indigo-600 text-white shadow-sm font-bold scale-102'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <FileText className="h-4 w-4" />
              Career Outcomes Report
            </button>
          </div>

          <p className="text-[10px] text-gray-400 font-mono hidden md:block">
            Target student: {profile.name || 'Generic Student'} • Arrears: {profile.arrears}
          </p>
        </div>

        {/* Tab Contents */}
        <div id="academic-explorer-tabs" className="space-y-6">
          
          {activeTab === 'profile' && (
            <div id="profile-tab-section" className="space-y-6">
              {/* Profile configure form */}
              <StudentProfileForm profile={profile} onChange={setProfile} />

              {/* Dynamic Transcript & Baseline Eligibility snapshots */}
              <ReportCard
                profile={profile}
                eligibleCourses={allEligibleCourses}
                eligibleCertifications={allEligibleCertifications}
                eligibleScholarships={allEligibleScholarships}
                eligiblePlacements={allEligiblePlacements}
              />
            </div>
          )}

          {activeTab === 'tree' && (
            <div id="tree-tab-section" className="space-y-4 animate-fade-in">
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl text-indigo-900 text-xs flex gap-2.5">
                <Info className="h-4 w-4 text-indigo-505 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Decision Tree Simulation:</strong> Watch our backtracking solver choose courses and search matching certifications/placements. You can step forward and backward, or press <strong>Play</strong> to automate the search and observe live evaluations and pruning constraints!
                </p>
              </div>
              
              {/* Backtracking Visual Decision Tree */}
              <BacktrackingTree
                rootNode={rootNode}
                trace={trace}
                selectedStudentName={profile.name}
                selectedPathForDirectAccess={selectedPathForDirectAccess}
                onClearDirectAccess={() => setSelectedPathForDirectAccess(null)}
                successfulPaths={successfulPaths}
              />
            </div>
          )}

          {activeTab === 'report' && (
            <div id="report-tab-section" className="space-y-6 animate-fade-in">
              {/* Personalized Career Pathway report card */}
              <CareerReport
                paths={successfulPaths}
                student={profile}
                onDirectAccess={handleDirectAccess}
              />
            </div>
          )}

        </div>

      </main>

      {/* Humble Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto text-xs py-6 text-gray-400 select-none">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-1">
          <p className="font-semibold text-gray-500">Academic Opportunity Decision Engine</p>
          <p>© 2026 Academic Placements &amp; Scholarships Backtracking Explorer. Built in Google AI Studio.</p>
        </div>
      </footer>

    </div>
  );
}
