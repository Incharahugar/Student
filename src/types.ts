/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudentProfile {
  name: string;
  percentage: number;
  programming: number;
  mathematics: number;
  networks: number;
  attendance: number;
  arrears: number; // count of current arrears
  skills: string[];
  income: number; // annual or monthly family income in Rs. or USD
}

export type Category = 'AI_DATA' | 'SOFTWARE_DEV' | 'NETWORKING_CYBER' | 'CORE_ENGINEERING' | 'BUSINESS_MARKETING';

export interface Course {
  id: string;
  name: string;
  category: Category;
  requirements: {
    percentage?: number;
    programming?: number;
    mathematics?: number;
    networks?: number;
    attendance?: number;
    maxArrears?: number;
    requiredSkills?: string[];
  };
  description: string;
}

export interface Certification {
  id: string;
  name: string;
  compatibleCategories: Category[];
  requirements: {
    percentage?: number;
    programming?: number;
    mathematics?: number;
    networks?: number;
    attendance?: number;
    maxArrears?: number;
    requiredSkills?: string[];
  };
  description: string;
}

export interface Scholarship {
  id: string;
  name: string;
  requirements: {
    percentage?: number;
    programming?: number;
    mathematics?: number;
    networks?: number;
    attendance?: number;
    maxArrears?: number;
    maxIncome?: number; // Maximum income to qualify
    requiredSkills?: string[];
  };
  description: string;
}

export interface PlacementOpportunity {
  id: string;
  name: string;
  compatibleCategories: Category[];
  requirements: {
    percentage?: number;
    programming?: number;
    mathematics?: number;
    networks?: number;
    attendance?: number;
    maxArrears?: number;
    requiredSkills?: string[];
  };
  description: string;
}

// Result of a single evaluation step in backtracking
export interface BacktrackingNode {
  id: string;           // Unique ID for tree node
  label: string;        // Opportunity name
  type: 'start' | 'course' | 'certification' | 'scholarship' | 'placement';
  parentId: string | null;
  eligible: boolean;
  reason: string;       // Explanation of check
  children: BacktrackingNode[];
  pathId: string;       // Unique ID for visual pathway tracking
}

// Full trace record of backtracking steps
export interface TraceStep {
  stepIndex: number;
  type: 'select' | 'check_pass' | 'check_fail' | 'backtrack' | 'success_path';
  level: 'course' | 'certification' | 'scholarship' | 'placement' | 'root';
  name: string;
  path: string[];       // Current path of names
  message: string;
}

export interface RecommendationPath {
  id: string;
  course: Course;
  certification: Certification;
  scholarship: Scholarship;
  placement: PlacementOpportunity;
}
