/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StudentProfile } from '../types';
import { User, Award, BookOpen, Clock, Heart, DollarSign, Brain, RefreshCcw } from 'lucide-react';

interface StudentProfileFormProps {
  profile: StudentProfile;
  onChange: (profile: StudentProfile) => void;
}

const PRESET_STUDENTS = [
  {
    name: 'Example Student (Prompt)',
    profile: {
      name: 'Elena Rostova',
      percentage: 82,
      programming: 88,
      mathematics: 79,
      networks: 72,
      attendance: 90,
      arrears: 0,
      skills: ['Python', 'Data Analysis', 'Development'],
      income: 35000,
    }
  },
  {
    name: 'Elite STEM Scholar',
    profile: {
      name: 'Adithya Kumar',
      percentage: 94,
      programming: 96,
      mathematics: 92,
      networks: 89,
      attendance: 95,
      arrears: 0,
      skills: ['Python', 'Java', 'Research', 'Cloud'],
      income: 120000,
    }
  },
  {
    name: 'Tech Whiz with Arrears',
    profile: {
      name: 'Rohan Sharma',
      percentage: 74,
      programming: 86,
      mathematics: 65,
      networks: 78,
      attendance: 82,
      arrears: 1,
      skills: ['Development', 'Python', 'Innovation'],
      income: 48000,
    }
  },
  {
    name: 'Cyber & Cloud Enthusiast',
    profile: {
      name: 'Sarah Jenkins',
      percentage: 78,
      programming: 75,
      mathematics: 72,
      networks: 85,
      attendance: 88,
      arrears: 0,
      skills: ['Security', 'Cloud', 'Networking'],
      income: 62000,
    }
  },
  {
    name: 'Creative Marketer & Pitcher',
    profile: {
      name: 'Maya Lin',
      percentage: 65,
      programming: 58,
      mathematics: 60,
      networks: 52,
      attendance: 78,
      arrears: 0,
      skills: ['Innovation', 'Development'],
      income: 25000,
    }
  }
];

const AVAILABLE_SKILLS = [
  'Python',
  'Java',
  'Cloud',
  'Development',
  'Security',
  'Networking',
  'Research',
  'Innovation',
  'Data Analysis'
];

export default function StudentProfileForm({ profile, onChange }: StudentProfileFormProps) {
  const handlePresetSelect = (presetProfile: StudentProfile) => {
    onChange({ ...presetProfile });
  };

  const updateField = (field: keyof StudentProfile, value: any) => {
    onChange({
      ...profile,
      [field]: value,
    });
  };

  const toggleSkill = (skill: string) => {
    const nextSkills = profile.skills.includes(skill)
      ? profile.skills.filter(s => s !== skill)
      : [...profile.skills, skill];
    updateField('skills', nextSkills);
  };

  return (
    <div id="student-profile-form" className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-150 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <User className="h-5 w-5 text-indigo-600" />
            Student Academic Profile
          </h2>
          <p className="text-xs text-gray-500 mt-1">Configure student stats & skills to explore valid paths</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-medium text-gray-400 self-center">Presets:</span>
          {PRESET_STUDENTS.map((preset, idx) => (
            <button
              key={idx}
              id={`preset-btn-${idx}`}
              onClick={() => handlePresetSelect(preset.profile)}
              className={`p-1.5 px-3 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                profile.name === preset.profile.name
                  ? 'bg-indigo-50 border-indigo-200 text-indigo-700 font-bold shadow-xs'
                  : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700'
              }`}
            >
              {preset.name.replace(' (Prompt)', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name, Arrears & Income Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Student Full Name
            </label>
            <div className="relative">
              <input
                id="profile-name-input"
                type="text"
                value={profile.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Enter Student Name"
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-colors"
              />
              <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                Active Arrears
              </label>
              <select
                id="arrears-select"
                value={profile.arrears}
                onChange={(e) => updateField('arrears', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-colors bg-white"
              >
                <option value="0">0 (No Arrears)</option>
                <option value="1">1 Active Arrear</option>
                <option value="2">2 Active Arrears</option>
                <option value="3">3 Active Arrears</option>
                <option value="4">4+ Active Arrears</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                Annual Family Income
              </label>
              <div className="relative">
                <input
                  id="income-input"
                  type="number"
                  value={profile.income}
                  step={5000}
                  min={10000}
                  max={200000}
                  onChange={(e) => updateField('income', parseInt(e.target.value) || 0)}
                  className="w-full pl-8 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-800 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-colors"
                />
                <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Badges for skills */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Brain className="h-3.5 w-3.5 text-indigo-500" />
              Technical & Professional Skills
            </label>
            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_SKILLS.map((skill) => {
                const isActive = profile.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    id={`skill-tag-${skill.toLowerCase()}`}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3 py-1 text-xs font-medium rounded-full border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-gray-400 mt-1.5">
              *Toggling skills unlocks matches for specialised certifications and placements.
            </p>
          </div>
        </div>

        {/* Academic Performance Metrics (Sliders) */}
        <div className="bg-gray-50/50 rounded-xl p-4 border border-gray-100 space-y-4">
          <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5 border-b border-gray-200 pb-2">
            <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
            Performance & Attendance Metrics
          </h3>

          {/* Cumulative Percentage */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-gray-700">Cumulative GPA Score (Percentage)</span>
              <span className="font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100">
                {profile.percentage}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="slider-percentage"
                type="range"
                min="50"
                max="100"
                value={profile.percentage}
                onChange={(e) => updateField('percentage', parseInt(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-ew-resize"
              />
            </div>
          </div>

          {/* Programming Marks */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-gray-700">Programming Languages Proficiency</span>
              <span className="font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-100">
                {profile.programming} / 100
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="slider-programming"
                type="range"
                min="40"
                max="100"
                value={profile.programming}
                onChange={(e) => updateField('programming', parseInt(e.target.value))}
                className="w-full accent-teal-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-ew-resize"
              />
            </div>
          </div>

          {/* Mathematics Marks */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-gray-700">Discrete Mathematics & Theory</span>
              <span className="font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100">
                {profile.mathematics} / 100
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="slider-mathematics"
                type="range"
                min="40"
                max="100"
                value={profile.mathematics}
                onChange={(e) => updateField('mathematics', parseInt(e.target.value))}
                className="w-full accent-sky-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-ew-resize"
              />
            </div>
          </div>

          {/* Networks Marks */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-gray-700">Computer Networks & Infrastructure</span>
              <span className="font-bold text-indigo-750 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
                {profile.networks} / 100
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="slider-networks"
                type="range"
                min="40"
                max="100"
                value={profile.networks}
                onChange={(e) => updateField('networks', parseInt(e.target.value))}
                className="w-full accent-purple-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-ew-resize"
              />
            </div>
          </div>

          {/* Attendance */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-gray-700 flex items-center gap-1">
                <Clock className="h-3 w-3 text-amber-500" />
                Lecture Attendance Rate
              </span>
              <span className={`font-bold px-2 py-0.5 rounded-md border ${
                profile.attendance >= 85
                  ? 'text-emerald-700 bg-emerald-50 border-emerald-100'
                  : profile.attendance >= 75
                  ? 'text-amber-750 bg-amber-50 border-amber-100'
                  : 'text-rose-700 bg-rose-50 border-rose-100'
              }`}>
                {profile.attendance}%
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="slider-attendance"
                type="range"
                min="60"
                max="100"
                value={profile.attendance}
                onChange={(e) => updateField('attendance', parseInt(e.target.value))}
                className="w-full accent-amber-600 h-1.5 bg-gray-200 rounded-lg appearance-none cursor-ew-resize"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
