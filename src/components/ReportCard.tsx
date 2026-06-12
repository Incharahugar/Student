/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StudentProfile, Course, Certification, Scholarship, PlacementOpportunity } from '../types';
import { getGrade } from '../opportunitiesData';
import { Award, CheckCircle2, AlertTriangle, Book, FileSpreadsheet, ShieldCheck, GraduationCap, Briefcase } from 'lucide-react';

interface ReportCardProps {
  profile: StudentProfile;
  eligibleCourses: Course[];
  eligibleCertifications: Certification[];
  eligibleScholarships: Scholarship[];
  eligiblePlacements: PlacementOpportunity[];
}

export default function ReportCard({
  profile,
  eligibleCourses,
  eligibleCertifications,
  eligibleScholarships,
  eligiblePlacements,
}: ReportCardProps) {
  const progGrade = getGrade(profile.programming);
  const mathGrade = getGrade(profile.mathematics);
  const netGrade = getGrade(profile.networks);
  const overallGrade = getGrade(profile.percentage);

  const hasArrears = profile.arrears > 0;
  const isAttendanceShort = profile.attendance < 75;

  // Compute a mock GPA on a 10.0 scale
  const totalScale = progGrade.scale + mathGrade.scale + netGrade.scale;
  const computedGPA = (totalScale / 3).toFixed(2);

  return (
    <div id="result-report-card-container" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Visual Report Card + Grade Sheet */}
      <div id="academic-grade-sheet" className="lg:col-span-2 bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between">
        
        {/* Header decoration */}
        <div className="bg-indigo-900 px-6 py-5 text-white relative">
          <div className="absolute right-4 top-4 opacity-10">
            <GraduationCap className="h-24 w-24 text-white" />
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <FileSpreadsheet className="h-6 w-6 text-indigo-300" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">
                Official University Transcript
              </span>
              <h3 className="text-lg font-bold tracking-tight">Consolidated Academic Grade Sheet</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 pt-4 border-t border-indigo-750 text-indigo-100 text-xs">
            <div>
              <span className="text-indigo-300 block text-[10px] font-semibold uppercase">Student Name</span>
              <span className="font-bold text-white">{profile.name || 'Anonymous Student'}</span>
            </div>
            <div>
              <span className="text-indigo-300 block text-[10px] font-semibold uppercase">Student UID</span>
              <span className="font-mono font-bold text-white">STU-2026-{(profile.name.length * 1234) % 9000 + 1000}</span>
            </div>
            <div>
              <span className="text-indigo-300 block text-[10px] font-semibold uppercase">Academic Standing</span>
              <span className={`font-semibold inline-flex items-center gap-1 ${hasArrears ? 'text-rose-300' : 'text-emerald-300'}`}>
                {hasArrears ? 'Academic Warning' : 'Outstanding'}
              </span>
            </div>
            <div>
              <span className="text-indigo-300 block text-[10px] font-semibold uppercase">Cumulative GPA</span>
              <span className="font-bold text-white">{computedGPA} / 10.0</span>
            </div>
          </div>
        </div>

        {/* Grade Table */}
        <div className="p-6 flex-1">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-150 text-gray-400 text-xs font-semibold uppercase tracking-wider">
                <th className="py-2.5">Course / Subject Code & Title</th>
                <th className="py-2.5 text-center">Marks (100)</th>
                <th className="py-2.5 text-center">Letter Grade</th>
                <th className="py-2.5 text-center">Grade Points</th>
                <th className="py-2.5 text-right">Result Status</th>
              </tr>
            </thead>
            <tbody>
              
              {/* Programming Languages */}
              <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td className="py-3">
                  <div className="font-semibold text-gray-800">CS-201: Programming Concepts & Logic</div>
                  <div className="text-[10px] text-gray-400">Core Software Engineering Foundations</div>
                </td>
                <td className="py-3 text-center font-mono font-medium text-gray-700">{profile.programming}</td>
                <td className="py-3 text-center">
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-md border inline-block w-8 text-center ${progGrade.color}`}>
                    {progGrade.letter}
                  </span>
                </td>
                <td className="py-3 text-center font-mono text-gray-600">{progGrade.scale}.0</td>
                <td className="py-3 text-right">
                  <span className={`text-xs font-bold ${profile.programming >= 50 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {profile.programming >= 50 ? 'PASS' : 'RA'}
                  </span>
                </td>
              </tr>
              
              {/* Discrete Mathematics */}
              <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td className="py-3">
                  <div className="font-semibold text-gray-800">MA-203: Discrete & Analytical Mathematics</div>
                  <div className="text-[10px] text-gray-400">Theory, Logic Systems & Statistics Core</div>
                </td>
                <td className="py-3 text-center font-mono font-medium text-gray-700">{profile.mathematics}</td>
                <td className="py-3 text-center">
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-md border inline-block w-8 text-center ${mathGrade.color}`}>
                    {mathGrade.letter}
                  </span>
                </td>
                <td className="py-3 text-center font-mono text-gray-600">{mathGrade.scale}.0</td>
                <td className="py-3 text-right">
                  <span className={`text-xs font-bold ${profile.mathematics >= 50 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {profile.mathematics >= 50 ? 'PASS' : 'RA'}
                  </span>
                </td>
              </tr>

              {/* Computer Networks */}
              <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
                <td className="py-3">
                  <div className="font-semibold text-gray-800">IT-205: Computer Networks & Infrastructure</div>
                  <div className="text-[10px] text-gray-400">Infrastructures, Routing & Protocol Systems</div>
                </td>
                <td className="py-3 text-center font-mono font-medium text-gray-700">{profile.networks}</td>
                <td className="py-3 text-center">
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-md border inline-block w-8 text-center ${netGrade.color}`}>
                    {netGrade.letter}
                  </span>
                </td>
                <td className="py-3 text-center font-mono text-gray-600">{netGrade.scale}.0</td>
                <td className="py-3 text-right">
                  <span className={`text-xs font-bold ${profile.networks >= 50 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {profile.networks >= 50 ? 'PASS' : 'RA'}
                  </span>
                </td>
              </tr>

              {/* Cumulative Metrics row */}
              <tr className="bg-gray-50/50 font-bold">
                <td className="py-3 px-2">
                  <div className="text-gray-900 font-bold uppercase text-[11px] tracking-wider">Cumulative Summary (Avg)</div>
                </td>
                <td className="py-3 text-center font-mono text-gray-900 border-t border-gray-200">{profile.percentage}%</td>
                <td className="py-3 text-center border-t border-gray-200">
                  <span className={`px-2 py-0.5 text-xs font-extrabold rounded-md border inline-block w-8 text-center ${overallGrade.color}`}>
                    {overallGrade.letter}
                  </span>
                </td>
                <td className="py-3 text-center font-mono text-indigo-750 border-t border-gray-200">{computedGPA}</td>
                <td className="py-3 text-right border-t border-gray-200">
                  <span className={`text-xs font-bold ${profile.percentage >= 50 ? 'text-indigo-600' : 'text-rose-600'}`}>
                    {profile.percentage >= 50 ? 'EL_PASS' : 'FAIL'}
                  </span>
                </td>
              </tr>

            </tbody>
          </table>
        </div>

        {/* Attendance, Arrears Alert Banner */}
        <div className="bg-gray-50 p-4 border-t border-gray-150 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${isAttendanceShort ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-700">Attendance Standard</p>
              <p className="text-[10px] text-gray-500">
                {profile.attendance}% logged (Course min: 75%, Scholarship min: 80%+)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full ${hasArrears ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
              {hasArrears ? <AlertTriangle className="h-4 w-4" /> : <ShieldCheck className="h-4 w-4" />}
            </div>
            <div>
              <p className="text-xs font-bold text-gray-700">Arrears Clearance Status</p>
              <p className="text-[10px] text-gray-500">
                {hasArrears ? `${profile.arrears} active academic backlog(s)` : 'No active backlogs. Highly Eligible.'}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Baseline Opportunities Eligibility Cards */}
      <div id="baseline-eligibility-summary" className="bg-white border border-gray-150 rounded-2xl shadow-sm p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Award className="h-5 w-5 text-teal-600" />
            Core Academic Eligibility
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Count of individual options from our static database where this student meets the baseline requirements before pathway matching.
          </p>

          <div className="space-y-4 mt-6">
            
            {/* Courses */}
            <div className="flex items-start gap-3.5 border-b border-gray-100 pb-3">
              <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-700 mt-0.5">
                <Book className="h-4 py-0.5 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Courses</span>
                  <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                    {eligibleCourses.length} / 17
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 line-clamp-2">
                  {eligibleCourses.length > 0
                    ? eligibleCourses.map(c => c.name).join(', ')
                    : 'No compatible courses aligned with requirements.'}
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex items-start gap-3.5 border-b border-gray-100 pb-3">
              <div className="p-2.5 bg-teal-50 rounded-lg text-teal-700 mt-0.5">
                <Award className="h-4 py-0.5 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Certifications</span>
                  <span className="text-xs font-extrabold text-teal-700 bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-full">
                    {eligibleCertifications.length} / 10
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 line-clamp-2">
                  {eligibleCertifications.length > 0
                    ? eligibleCertifications.map(c => c.name).join(', ')
                    : 'No compatible certifications aligned.'}
                </p>
              </div>
            </div>

            {/* Scholarships */}
            <div className="flex items-start gap-3.5 border-b border-gray-100 pb-3">
              <div className="p-2.5 bg-amber-50 rounded-lg text-amber-750 mt-0.5">
                <GraduationCap className="h-4 py-0.5 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Scholarships</span>
                  <span className="text-xs font-extrabold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
                    {eligibleScholarships.length} / 6
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 line-clamp-2">
                  {eligibleScholarships.length > 0
                    ? eligibleScholarships.map(s => s.name).join(', ')
                    : 'No compatible scholarships.'}
                </p>
              </div>
            </div>

            {/* Placements */}
            <div className="flex items-start gap-3.5 border-b border-gray-100 pb-3">
              <div className="p-2.5 bg-purple-50 rounded-lg text-purple-700 mt-0.5">
                <Briefcase className="h-4 py-0.5 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Placements</span>
                  <span className="text-xs font-extrabold text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full">
                    {eligiblePlacements.length} / 6
                  </span>
                </div>
                <p className="text-[10px] text-gray-500 line-clamp-2">
                  {eligiblePlacements.length > 0
                    ? eligiblePlacements.map(p => p.name).join(', ')
                    : 'No placement combinations match baseline criteria.'}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Warning Badge if any arrears or low attendance */}
        {(hasArrears || isAttendanceShort) && (
          <div className="mt-4 p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-2 text-rose-800 text-xs">
            <AlertTriangle className="h-4 w-4 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Backtracking Pruning Alert</p>
              <p className="text-[10px] text-rose-600/95 mt-0.5">
                {hasArrears && 'Active backlogs immediately prune Dream placements & Merit scholarships. '}
                {isAttendanceShort && 'Attendance below 75% triggers course eligibility failures.'}
              </p>
            </div>
          </div>
        )}
        
      </div>

    </div>
  );
}
