/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  StudentProfile,
  Course,
  Certification,
  Scholarship,
  PlacementOpportunity,
  BacktrackingNode,
  TraceStep,
  RecommendationPath
} from './types';
import { COURSES, CERTIFICATIONS, SCHOLARSHIPS, PLACEMENTS } from './opportunitiesData';

// Generate unique IDs for nodes
let nodeCounter = 0;
const generateId = () => `node-${++nodeCounter}`;

// 1. Eligibility Checkers
interface EligibilityResult {
  eligible: boolean;
  reason: string;
}

export function checkCourseEligibility(student: StudentProfile, course: Course): EligibilityResult {
  const req = course.requirements;
  const reasons: string[] = [];

  if (req.percentage !== undefined && student.percentage < req.percentage) {
    reasons.push(`Percentage ${student.percentage}% < required ${req.percentage}%`);
  }
  if (req.programming !== undefined && student.programming < req.programming) {
    reasons.push(`Programming mark ${student.programming} < required ${req.programming}`);
  }
  if (req.mathematics !== undefined && student.mathematics < req.mathematics) {
    reasons.push(`Mathematics mark ${student.mathematics} < required ${req.mathematics}`);
  }
  if (req.networks !== undefined && student.networks < req.networks) {
    reasons.push(`Networks mark ${student.networks} < required ${req.networks}`);
  }
  if (req.attendance !== undefined && student.attendance < req.attendance) {
    reasons.push(`Attendance ${student.attendance}% < required ${req.attendance}%`);
  }
  if (req.maxArrears !== undefined && student.arrears > req.maxArrears) {
    reasons.push(`Arrears count ${student.arrears} > max allowed ${req.maxArrears}`);
  }
  if (req.requiredSkills !== undefined && req.requiredSkills.length > 0) {
    const hasSkill = req.requiredSkills.some(s => student.skills.includes(s));
    if (!hasSkill) {
      reasons.push(`Requires at least one skill: [${req.requiredSkills.join(', ')}]`);
    }
  }

  if (reasons.length > 0) {
    return { eligible: false, reason: reasons.join('; ') };
  }
  return { eligible: true, reason: 'Eligible for Course!' };
}

export function checkCertificationEligibility(student: StudentProfile, cert: Certification): EligibilityResult {
  const req = cert.requirements;
  const reasons: string[] = [];

  if (req.percentage !== undefined && student.percentage < req.percentage) {
    reasons.push(`Percentage ${student.percentage}% < required ${req.percentage}%`);
  }
  if (req.programming !== undefined && student.programming < req.programming) {
    reasons.push(`Programming mark ${student.programming} < required ${req.programming}`);
  }
  if (req.mathematics !== undefined && student.mathematics < req.mathematics) {
    reasons.push(`Mathematics mark ${student.mathematics} < required ${req.mathematics}`);
  }
  if (req.networks !== undefined && student.networks < req.networks) {
    reasons.push(`Networks mark ${student.networks} < required ${req.networks}`);
  }
  if (req.attendance !== undefined && student.attendance < req.attendance) {
    reasons.push(`Attendance ${student.attendance}% < required ${req.attendance}%`);
  }
  if (req.maxArrears !== undefined && student.arrears > req.maxArrears) {
    reasons.push(`Arrears count ${student.arrears} > max allowed ${req.maxArrears}`);
  }
  if (req.requiredSkills !== undefined && req.requiredSkills.length > 0) {
    const hasSkill = req.requiredSkills.some(s => student.skills.includes(s));
    if (!hasSkill) {
      reasons.push(`Requires at least one skill: [${req.requiredSkills.join(', ')}]`);
    }
  }

  if (reasons.length > 0) {
    return { eligible: false, reason: reasons.join('; ') };
  }
  return { eligible: true, reason: 'Eligible for Certification!' };
}

export function checkScholarshipEligibility(student: StudentProfile, scholarship: Scholarship): EligibilityResult {
  const req = scholarship.requirements;
  const reasons: string[] = [];

  if (req.percentage !== undefined && student.percentage < req.percentage) {
    reasons.push(`Percentage ${student.percentage}% < required ${req.percentage}%`);
  }
  if (req.programming !== undefined && student.programming < req.programming) {
    reasons.push(`Programming mark ${student.programming} < required ${req.programming}`);
  }
  if (req.mathematics !== undefined && student.mathematics < req.mathematics) {
    reasons.push(`Mathematics mark ${student.mathematics} < required ${req.mathematics}`);
  }
  if (req.attendance !== undefined && student.attendance < req.attendance) {
    reasons.push(`Attendance ${student.attendance}% < required ${req.attendance}%`);
  }
  if (req.maxArrears !== undefined && student.arrears > req.maxArrears) {
    reasons.push(`Arrears count ${student.arrears} > max allowed ${req.maxArrears}`);
  }
  if (req.maxIncome !== undefined && student.income > req.maxIncome) {
    reasons.push(`Annual income $${student.income} > threshold $${req.maxIncome} for Need-Based assistance`);
  }
  if (req.requiredSkills !== undefined && req.requiredSkills.length > 0) {
    const hasSkill = req.requiredSkills.some(s => student.skills.includes(s));
    if (!hasSkill) {
      reasons.push(`Requires skills: [${req.requiredSkills.join(', ')}]`);
    }
  }

  if (reasons.length > 0) {
    return { eligible: false, reason: reasons.join('; ') };
  }
  return { eligible: true, reason: 'Eligible for Scholarship!' };
}

export function checkPlacementEligibility(student: StudentProfile, placement: PlacementOpportunity): EligibilityResult {
  const req = placement.requirements;
  const reasons: string[] = [];

  if (req.percentage !== undefined && student.percentage < req.percentage) {
    reasons.push(`Percentage ${student.percentage}% < required ${req.percentage}%`);
  }
  if (req.programming !== undefined && student.programming < req.programming) {
    reasons.push(`Programming mark ${student.programming} < required ${req.programming}`);
  }
  if (req.mathematics !== undefined && student.mathematics < req.mathematics) {
    reasons.push(`Mathematics mark ${student.mathematics} < required ${req.mathematics}`);
  }
  if (req.networks !== undefined && student.networks < req.networks) {
    reasons.push(`Networks mark ${student.networks} < required ${req.networks}`);
  }
  if (req.attendance !== undefined && student.attendance < req.attendance) {
    reasons.push(`Attendance ${student.attendance}% < required ${req.attendance}%`);
  }
  if (req.maxArrears !== undefined && student.arrears > req.maxArrears) {
    reasons.push(`Arrears count ${student.arrears} > max allowed ${req.maxArrears}`);
  }
  if (req.requiredSkills !== undefined && req.requiredSkills.length > 0) {
    const hasSkill = req.requiredSkills.some(s => student.skills.includes(s));
    if (!hasSkill) {
      reasons.push(`Requires skills: [${req.requiredSkills.join(', ')}]`);
    }
  }

  if (reasons.length > 0) {
    return { eligible: false, reason: reasons.join('; ') };
  }
  return { eligible: true, reason: 'Eligible for Placement!' };
}

// 2. Core Backtracking Engine with Trace Capture and Tree Generation
export interface BacktrackingResult {
  successfulPaths: RecommendationPath[];
  rootNode: BacktrackingNode;
  trace: TraceStep[];
  allEligibleCourses: Course[];
  allEligibleCertifications: Certification[];
  allEligibleScholarships: Scholarship[];
  allEligiblePlacements: PlacementOpportunity[];
}

export function runBacktracking(student: StudentProfile): BacktrackingResult {
  nodeCounter = 0;
  const trace: TraceStep[] = [];
  const successfulPaths: RecommendationPath[] = [];
  let stepIndex = 0;

  const addTrace = (
    type: TraceStep['type'],
    level: TraceStep['level'],
    name: string,
    path: string[],
    message: string
  ) => {
    trace.push({
      stepIndex: ++stepIndex,
      type,
      level,
      name,
      path: [...path],
      message,
    });
  };

  // Pre-evaluate static eligibility list for summary tables
  const allEligibleCourses = COURSES.filter(c => checkCourseEligibility(student, c).eligible);
  const allEligibleCertifications = CERTIFICATIONS.filter(c => checkCertificationEligibility(student, c).eligible);
  const allEligibleScholarships = SCHOLARSHIPS.filter(s => checkScholarshipEligibility(student, s).eligible);
  const allEligiblePlacements = PLACEMENTS.filter(p => checkPlacementEligibility(student, p).eligible);

  // Initialize visual tree root
  const rootNode: BacktrackingNode = {
    id: 'root',
    label: 'Start (Student Academic Profile)',
    type: 'start',
    parentId: null,
    eligible: true,
    reason: 'Initial profile loaded.',
    children: [],
    pathId: 'root',
  };

  addTrace('select', 'root', 'Start', [], 'Beginning academic opportunity exploration recursive backtracking.');

  // Recursive backtrack solver
  function solve(
    currentCourse: Course | null,
    currentCert: Certification | null,
    currentScholarship: Scholarship | null,
    currentPathNode: BacktrackingNode,
    currentNamePath: string[]
  ) {
    const currentPathIdPrefix = currentPathNode.pathId;

    // Level 1: Choose Courses
    if (!currentCourse) {
      for (const course of COURSES) {
        const nextPath = [...currentNamePath, course.name];
        
        const check = checkCourseEligibility(student, course);
        const childNode: BacktrackingNode = {
          id: generateId(),
          label: course.name,
          type: 'course',
          parentId: currentPathNode.id,
          eligible: check.eligible,
          reason: check.reason,
          children: [],
          pathId: `${currentPathIdPrefix}-${course.id}`,
        };
        currentPathNode.children.push(childNode);

        if (check.eligible) {
          addTrace('check_pass', 'course', course.name, nextPath, `✔ Eligible for Course: ${course.name}. Continuing exploration.`);
          // Recurse to next level
          solve(course, null, null, childNode, nextPath);
        } else {
          addTrace(
            'check_fail',
            'course',
            course.name,
            nextPath,
            `✘ INELIGIBLE for ${course.name}: ${check.reason}. Backtracking to find another Course.`
          );
        }
      }
      return;
    }

    // Level 2: Choose Certifications compatible with Course's category
    if (currentCourse && !currentCert) {
      // Find certs linked to course's category
      const compatibleCerts = CERTIFICATIONS.filter(cert =>
        cert.compatibleCategories.includes(currentCourse.category)
      );

      if (compatibleCerts.length === 0) {
        addTrace(
          'backtrack',
          'course',
          currentCourse.name,
          currentNamePath,
          `No compatible certifications for category ${currentCourse.category}. Backtracking.`
        );
        return;
      }

      for (const cert of compatibleCerts) {
        const nextPath = [...currentNamePath, cert.name];

        const check = checkCertificationEligibility(student, cert);
        const childNode: BacktrackingNode = {
          id: generateId(),
          label: cert.name,
          type: 'certification',
          parentId: currentPathNode.id,
          eligible: check.eligible,
          reason: check.reason,
          children: [],
          pathId: `${currentPathIdPrefix}-${cert.id}`,
        };
        currentPathNode.children.push(childNode);

        if (check.eligible) {
          addTrace('check_pass', 'certification', cert.name, nextPath, `✔ Eligible for Certification: ${cert.name}. Continuing exploration.`);
          // Recurse to next level
          solve(currentCourse, cert, null, childNode, nextPath);
        } else {
          addTrace(
            'check_fail',
            'certification',
            cert.name,
            nextPath,
            `✘ INELIGIBLE for ${cert.name}: ${check.reason}. Backtracking to find another Certification.`
          );
        }
      }
      return;
    }

    // Level 3: Choose Scholarships
    if (currentCourse && currentCert && !currentScholarship) {
      for (const scholarship of SCHOLARSHIPS) {
        const nextPath = [...currentNamePath, scholarship.name];

        const check = checkScholarshipEligibility(student, scholarship);
        const childNode: BacktrackingNode = {
          id: generateId(),
          label: scholarship.name,
          type: 'scholarship',
          parentId: currentPathNode.id,
          eligible: check.eligible,
          reason: check.reason,
          children: [],
          pathId: `${currentPathIdPrefix}-${scholarship.id}`,
        };
        currentPathNode.children.push(childNode);

        if (check.eligible) {
          addTrace('check_pass', 'scholarship', scholarship.name, nextPath, `✔ Eligible for Scholarship: ${scholarship.name}. Continuing exploration.`);
          // Recurse to next level
          solve(currentCourse, currentCert, scholarship, childNode, nextPath);
        } else {
          addTrace(
            'check_fail',
            'scholarship',
            scholarship.name,
            nextPath,
            `✘ INELIGIBLE for Scholarship ${scholarship.name}: ${check.reason}. Backtracking to next Scholarship.`
          );
        }
      }
      return;
    }

    // Level 4: Choose Placements compatible with Course's category
    if (currentCourse && currentCert && currentScholarship) {
      const compatiblePlacements = PLACEMENTS.filter(pl =>
        pl.compatibleCategories.includes(currentCourse.category)
      );

      if (compatiblePlacements.length === 0) {
        addTrace(
          'backtrack',
          'scholarship',
          currentScholarship.name,
          currentNamePath,
          `No compatible placements for category ${currentCourse.category}. Backtracking.`
        );
        return;
      }

      for (const placement of compatiblePlacements) {
        const nextPath = [...currentNamePath, placement.name];

        const check = checkPlacementEligibility(student, placement);
        const childNode: BacktrackingNode = {
          id: generateId(),
          label: placement.name,
          type: 'placement',
          parentId: currentPathNode.id,
          eligible: check.eligible,
          reason: check.reason,
          children: [],
          pathId: `${currentPathIdPrefix}-${placement.id}`,
        };
        currentPathNode.children.push(childNode);

        if (check.eligible) {
          addTrace('success_path', 'placement', placement.name, nextPath, `🎯 VALID PATH FOUND: ${nextPath.join(' → ')}`);
          successfulPaths.push({
            id: `path-${successfulPaths.length + 1}`,
            course: currentCourse,
            certification: currentCert,
            scholarship: currentScholarship,
            placement,
          });
        } else {
          addTrace(
            'check_fail',
            'placement',
            placement.name,
            nextPath,
            `✘ INELIGIBLE for Placement ${placement.name}: ${check.reason}. Backtracking.`
          );
        }
      }
      return;
    }
  }

  // Fire off recursive solution
  solve(null, null, null, rootNode, []);

  // Post-process visual tree: filter out dead end nodes from successfully evaluated nodes,
  // or flag nodes that led to a successful path so the user can easily toggle a view of
  // "Only Successful Paths" vs "Full Backtracking Tree (Evaluated Decisions)"
  markSuccessfulNodes(rootNode, successfulPaths);

  return {
    successfulPaths,
    rootNode,
    trace,
    allEligibleCourses,
    allEligibleCertifications,
    allEligibleScholarships,
    allEligiblePlacements,
  };
}

// Recursively tags nodes that contribute to a completed successfully recommended path
function markSuccessfulNodes(node: BacktrackingNode, successfulPaths: RecommendationPath[]): boolean {
  if (node.type === 'placement' && node.eligible) {
    (node as any).isSuccessfulPathPart = true;
    return true;
  }

  let leadingToSuccess = false;
  for (const child of node.children) {
    const childSucceeded = markSuccessfulNodes(child, successfulPaths);
    if (childSucceeded) {
      leadingToSuccess = true;
    }
  }

  // Tag node if it has success in children
  if (leadingToSuccess) {
    // We can add safe dynamic fields
    (node as any).isSuccessfulPathPart = true;
  }
  return leadingToSuccess || (node.type === 'placement' && node.eligible);
}
