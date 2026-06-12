/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { BacktrackingNode, TraceStep } from '../types';
import { Play, Pause, SkipForward, SkipBack, RefreshCw, ZoomIn, ZoomOut, Check, X, ShieldAlert, BookOpen, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface BacktrackingTreeProps {
  rootNode: BacktrackingNode;
  trace: TraceStep[];
  selectedStudentName: string;
  selectedPathForDirectAccess?: string | null;
  onClearDirectAccess?: () => void;
  successfulPaths?: any[];
}

interface FlattenedNode {
  node: BacktrackingNode;
  depth: number;
  x: number;
  y: number;
  parentX?: number;
  parentY?: number;
}

export default function BacktrackingTree({
  rootNode,
  trace,
  selectedStudentName,
  selectedPathForDirectAccess,
  onClearDirectAccess,
  successfulPaths
}: BacktrackingTreeProps) {
  // Filter states
  const [showOnlySuccessful, setShowOnlySuccessful] = useState<boolean>(true);
  const [selectedCourseFilter, setSelectedCourseFilter] = useState<string>('all');
  
  // Interactive Simulation states
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(999);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(800); // ms per step
  
  // Selected inspect node state
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);

  // Zoom control (default to 0.85 for visual compactness!)
  const [zoom, setZoom] = useState<number>(0.85);

  // SVG scrolling helper
  const treeContainerRef = useRef<HTMLDivElement>(null);

  // Helper to check if a trace step belongs to a successful path
  const isStepSuccessful = useMemo(() => {
    const successSet = new Set<string>();
    
    const collectFromNode = (node: BacktrackingNode, currentPath: string[]) => {
      const isPartSuccess = (node as any).isSuccessfulPathPart;
      if (isPartSuccess) {
        const nextPath = [...currentPath, node.label];
        successSet.add(nextPath.join('➔'));
        for (const child of node.children) {
          collectFromNode(child, nextPath);
        }
      }
    };
    
    for (const child of rootNode.children) {
      collectFromNode(child, []);
    }
    
    return (step: TraceStep) => {
      if (step.type === 'select' && step.level === 'root') return true;
      const stepKey = [...step.path, step.name].join('➔');
      return successSet.has(stepKey);
    };
  }, [rootNode]);

  // Compute active filtered trace based on filters to reduce unnecessary simulation steps
  const filteredTrace = useMemo(() => {
    if (!showOnlySuccessful) return trace;
    return trace.filter(isStepSuccessful);
  }, [trace, showOnlySuccessful, isStepSuccessful]);

  // Reset steps when trace updates (e.g. when student profile or filters change)
  useEffect(() => {
    setCurrentStepIndex(filteredTrace.length);
    setIsPlaying(false);
  }, [filteredTrace]);

  // Direct Access: Handle locator query to highlight, filter, inspect and scroll the node
  useEffect(() => {
    if (selectedPathForDirectAccess && successfulPaths) {
      const match = successfulPaths.find(p => p.id === selectedPathForDirectAccess);
      if (match) {
        // Filter to matching course
        setSelectedCourseFilter(match.course.name);
        // Force recommended to true
        setShowOnlySuccessful(true);
        
        // Find placement node sequence to inspect
        const findNodeIdByPath = (node: BacktrackingNode, segments: string[]): string | null => {
          let current: BacktrackingNode | undefined = node;
          for (const s of segments) {
            current = current?.children.find(c => c.label === s);
            if (!current) return null;
          }
          return current.id;
        };
        const pathSegs = [match.course.name, match.certification.name, match.scholarship.name, match.placement.name];
        const placementId = findNodeIdByPath(rootNode, pathSegs);
        if (placementId) {
          setInspectedNodeId(placementId);
          setCurrentStepIndex(999); // Force all nodes to be simulated visible synchronously!
        }
        
        if (onClearDirectAccess) {
          onClearDirectAccess();
        }
      }
    }
  }, [selectedPathForDirectAccess, successfulPaths, rootNode, onClearDirectAccess]);

  // Auto toggle between showing only successful paths and full tree depending on if matches exist
  useEffect(() => {
    const hasSuccess = rootNode.children.some((c: any) => c.isSuccessfulPathPart);
    setShowOnlySuccessful(hasSuccess);
  }, [rootNode]);

  // Handle Playback Loop using filteredTrace to reduce/optimize simulation steps!
  useEffect(() => {
    let intervalId: any = null;
    if (isPlaying) {
      intervalId = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= filteredTrace.length) {
            setIsPlaying(false); // Finished play
            return prev;
          }
          return prev + 1;
        });
      }, playbackSpeed);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isPlaying, playbackSpeed, filteredTrace.length]);

  // Compute which nodes should be evaluated based on current simulation step!
  const { visibleNodeIds, currentEvaluatingNodeLabel } = useMemo(() => {
    const activeIds = new Set<string>();
    // Add start
    activeIds.add('root');
    let currentLabel = '';

    if (currentStepIndex === 0) {
      return { visibleNodeIds: activeIds, currentEvaluatingNodeLabel: 'Start' };
    }

    // Step through the trace up to the current simulated step index
    // Using filteredTrace ensures the simulation steps perfectly align with visible nodes
    for (let i = 0; i < currentStepIndex; i++) {
      const step = filteredTrace[i];
      if (!step) continue;
      
      currentLabel = step.name;

      // Find matched opportunity ID path
      const traverseMatch = (n: BacktrackingNode, idx: number, namePath: string[]) => {
        if (idx >= namePath.length) return;
        const targetName = namePath[idx];
        
        for (const child of n.children) {
          if (child.label === targetName) {
            activeIds.add(child.id);
            traverseMatch(child, idx + 1, namePath);
            break;
          }
        }
      };

      // Match level trace to register all nodes along the path (fixing visual simulation node rendering)
      const fullPath = [...step.path, step.name];
      traverseMatch(rootNode, 0, fullPath);
    }

    return { visibleNodeIds: activeIds, currentEvaluatingNodeLabel: currentLabel };
  }, [rootNode, filteredTrace, currentStepIndex]);

  // Extract list of all course names in the tree for the filter dropdown
  const coursesInTree = useMemo(() => {
    return rootNode.children.map(c => c.label).sort();
  }, [rootNode]);

  // Auto-scroll the inspected node into view
  useEffect(() => {
    if (inspectedNodeId) {
      const timer = setTimeout(() => {
        const element = document.getElementById(`tree-node-${inspectedNodeId}`);
        if (element && treeContainerRef.current) {
          const container = treeContainerRef.current;
          const rect = element.getBoundingClientRect();
          const containerRect = container.getBoundingClientRect();
          
          // Compute correct scaled offset position
          const offsetLeft = element.offsetLeft * zoom;
          const offsetTop = element.offsetTop * zoom;
          
          container.scrollTo({
            left: offsetLeft - containerRect.width / 2 + (rect.width * zoom) / 2,
            top: offsetTop - containerRect.height / 2 + (rect.height * zoom) / 2,
            behavior: 'smooth'
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [inspectedNodeId, zoom]);

  // Build coordinate-mapped flattened list of visible nodes
  // Layout strategy: Calculate vertical positions based on DFS traversal
  const layoutData = useMemo(() => {
    const nodes: FlattenedNode[] = [];
    let verticalCounter = 0;

    const traverse = (
      node: BacktrackingNode,
      depth: number,
      parentX?: number,
      parentY?: number
    ) => {
      const isRoot = node.id === 'root';
      
      // Determine if node passes filters
      let matchesCourseFilter = true;
      if (!isRoot && selectedCourseFilter !== 'all') {
        const pathChunks = node.pathId.split('-');
        // check second segment (course level) against filtered course
        const firstChild = rootNode.children.find(c => c.label === selectedCourseFilter);
        if (firstChild) {
          const expectedCoursePrefix = firstChild.pathId;
          if (!node.pathId.startsWith(expectedCoursePrefix) && node.id !== 'root') {
            matchesCourseFilter = false;
          }
        }
      }

      const isPartSuccess = (node as any).isSuccessfulPathPart;
      
      let passesSuccessFilter = true;
      if (showOnlySuccessful) {
        // Must be root, or a successful path part, or an eligible node leading to completed success path, or an eligible placement
        passesSuccessFilter = isRoot || isPartSuccess || (node.type === 'placement' && node.eligible);
      }

      const isSimulatedVisible = visibleNodeIds.has(node.id);

      if (!isSimulatedVisible || !matchesCourseFilter || !passesSuccessFilter) {
        return; // Pruned out or not evaluated yet
      }

      // X coordinate spaced out by layer level
      // Depth 0: Start (x=50)
      // Depth 1: Course (x=235)
      // Depth 2: Certification (x=420)
      // Depth 3: Scholarship (x=605)
      // Depth 4: Placement (x=790)
      const x = 50 + depth * 185;

      // Temporary node reference to add after kids have y positions
      const tempFlattened: any = {
        node,
        depth,
        x,
        parentX,
        parentY,
      };

      const spacing = showOnlySuccessful ? 44 : 34;

      if (node.children && node.children.length > 0) {
        const childPositionsY: number[] = [];
        
        for (const child of node.children) {
          const childY = traverse(child, depth + 1, x, 0); // Temporary y
          if (childY !== undefined) {
            childPositionsY.push(childY);
          }
        }

        if (childPositionsY.length > 0) {
          // Parent Y is midpoint of child Ys
          const minVal = Math.min(...childPositionsY);
          const maxVal = Math.max(...childPositionsY);
          tempFlattened.y = minVal + (maxVal - minVal) / 2;
        } else {
          // If no children passed the active filters, act as leaf
          verticalCounter += 1;
          tempFlattened.y = verticalCounter * spacing + 20;
        }
      } else {
        // Leaf node gets next vertical column slot
        verticalCounter += 1;
        tempFlattened.y = verticalCounter * spacing + 20;
      }

      // Re-propagate correct coordinates to children paths
      nodes.push(tempFlattened);
      return tempFlattened.y;
    };

    traverse(rootNode, 0);

    // Re-link parent coordinates to child links correctly
    const coordinateMap = new Map<string, {x: number, y: number}>();
    nodes.forEach(f => coordinateMap.set(f.node.id, { x: f.x, y: f.y }));

    nodes.forEach(f => {
      if (f.node.parentId && coordinateMap.has(f.node.parentId)) {
        const pLoc = coordinateMap.get(f.node.parentId);
        f.parentX = pLoc?.x;
        f.parentY = pLoc?.y;
      }
    });

    const spacing = showOnlySuccessful ? 44 : 34;
    const totalHeight = Math.max((verticalCounter + 1) * spacing + 50, 420);
    return { flattenedNodes: nodes, totalHeight };
  }, [rootNode, showOnlySuccessful, selectedCourseFilter, visibleNodeIds]);

  // Selected Inspections data lookup
  const inspectedNode = useMemo(() => {
    if (!inspectedNodeId) return null;
    const findNode = (node: BacktrackingNode): BacktrackingNode | null => {
      if (node.id === inspectedNodeId) return node;
      for (const child of node.children) {
        const found = findNode(child);
        if (found) return found;
      }
      return null;
    };
    return findNode(rootNode);
  }, [rootNode, inspectedNodeId]);

  // Trace step logger helpers
  const currentTraceDescription = useMemo(() => {
    if (currentStepIndex === 0) {
      return { message: 'Ready. Start simulated backtracking recursion.', type: 'select' as const };
    }
    const currentStep = filteredTrace[currentStepIndex - 1];
    return currentStep ? { message: currentStep.message, type: currentStep.type } : null;
  }, [filteredTrace, currentStepIndex]);

  return (
    <div id="backtracking-decision-tree-container" className="bg-white border border-gray-150 rounded-2xl shadow-sm overflow-hidden flex flex-col">
      
      {/* Simulation Controls & Toolbar */}
      <div id="simulation-playback-toolbar" className="bg-gray-50 border-b border-gray-150 p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-900 tracking-tight flex items-center gap-1.5">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-600"></span>
            </span>
            Decision Tree Solver Simulation
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Recursively explore matches. Click nodes to inspect specific constraint values.
          </p>
        </div>

        {/* Stepper & Sizing controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-xs">
            {/* Prev step */}
            <button
              id="sim-step-prev"
              title="Previous Step"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIndex(prev => Math.max(0, prev - 1));
              }}
              disabled={currentStepIndex === 0}
              className="p-1 text-gray-600 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            {/* Play / Pause */}
            <button
              id="sim-play-pause"
              title={isPlaying ? 'Pause' : 'Play Simulation'}
              onClick={() => {
                if (currentStepIndex >= filteredTrace.length) {
                  setCurrentStepIndex(0); // auto reset on play
                }
                setIsPlaying(!isPlaying);
              }}
              className="p-1 px-2.5 text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors flex items-center gap-1 text-xs font-bold cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-indigo-700" />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            {/* Next step */}
            <button
              id="sim-step-next"
              title="Next Step"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIndex(prev => Math.min(filteredTrace.length, prev + 1));
              }}
              disabled={currentStepIndex >= filteredTrace.length}
              className="p-1 text-gray-600 hover:bg-gray-100 rounded-md transition-colors disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            <span className="h-4 w-[1px] bg-gray-200 mx-1"></span>

            {/* Reset */}
            <button
              id="sim-reset"
              title="Show End State"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStepIndex(filteredTrace.length);
              }}
              className="p-1 hover:bg-gray-100 text-gray-505 rounded-md transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="text-xs font-mono font-bold text-gray-500">
            {currentStepIndex} / {filteredTrace.length} steps
          </span>

          <span className="h-4 w-[1px] bg-gray-200 mx-1 hidden sm:inline-block"></span>

          {/* Sizing/Zoom controls */}
          <div className="flex items-center bg-white border border-gray-200 rounded-lg p-1 shadow-xs gap-1">
            <button
              id="btn-zoom-out"
              title="Zoom Out"
              type="button"
              onClick={() => setZoom(prev => Math.max(0.4, prev - 0.1))}
              className="p-1 hover:bg-gray-100 text-gray-600 rounded-md transition-colors cursor-pointer"
            >
              <ZoomOut className="h-3 w-3" />
            </button>
            <span className="text-[10px] font-mono font-bold text-gray-550 px-1.5 bg-gray-50 rounded select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              id="btn-zoom-in"
              title="Zoom In"
              type="button"
              onClick={() => setZoom(prev => Math.min(1.4, prev + 0.1))}
              className="p-1 hover:bg-gray-100 text-gray-650 rounded-md transition-colors cursor-pointer"
            >
              <ZoomIn className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Options bar */}
      <div id="tree-filter-options-row" className="bg-white border-b border-gray-100 p-3 px-4 flex flex-wrap gap-4 items-center justify-between text-xs text-gray-600 shadow-2xs">
        
        {/* Pathway filters */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 font-semibold text-gray-750 cursor-pointer">
            <input
              id="checkbox-successful-only"
              type="checkbox"
              checked={showOnlySuccessful}
              onChange={(e) => setShowOnlySuccessful(e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-100 h-4 w-4 accent-indigo-600"
            />
            <span className="flex items-center gap-1">
              Recommended Careers Only
              <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[3]" />
            </span>
          </label>

          <label className="flex items-center gap-1.5 font-semibold text-gray-700 cursor-pointer border-l border-gray-200 pl-3">
            <input
              id="checkbox-show-failures"
              type="checkbox"
              checked={!showOnlySuccessful}
              onChange={(e) => setShowOnlySuccessful(!e.target.checked)}
              className="rounded text-indigo-600 focus:ring-indigo-100 h-4 w-4 accent-indigo-600"
            />
            <span id="label-failures" className="flex items-center gap-1 text-rose-700 bg-rose-50 border border-rose-100 px-1.5 py-0.5 rounded-sm">
              Show Backtrack Failures
              <X className="h-3.5 w-3.5 text-rose-600 stroke-[3]" />
            </span>
          </label>
        </div>

        {/* Course Filter Dropdown */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-500">Focus Sector:</span>
          <select
            id="course-filter-select"
            value={selectedCourseFilter}
            onChange={(e) => setSelectedCourseFilter(e.target.value)}
            className="p-1 px-2 border border-gray-200 rounded-md bg-gray-50 text-xs font-medium text-gray-800 outline-none focus:border-indigo-400"
          >
            <option value="all">🌐 All Academic Sectors</option>
            {coursesInTree.map(name => (
              <option key={name} value={name}>🎓 {name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Simulator Trace Console Display */}
      {currentTraceDescription && (
        <div id="sim-live-console" className="bg-gray-950 p-3 px-4 text-xs font-mono flex items-center justify-between text-indigo-200">
          <div className="flex items-center gap-2 truncate">
            <span className="px-1.5 py-0.5 rounded-sm text-[9px] bg-indigo-900 border border-indigo-700 uppercase font-black tracking-widest text-indigo-300">
              {currentTraceDescription.type === 'success_path' ? 'Target Achieved' : 'Evaluator'}
            </span>
            <span className={`truncate text-gray-300 ${
              currentTraceDescription.type === 'check_fail' ? 'text-red-400 font-bold' :
              currentTraceDescription.type === 'success_path' ? 'text-green-400 font-extrabold' : ''
            }`}>
              {currentTraceDescription.message}
            </span>
          </div>
          <span className="hidden sm:inline-block text-[10px] text-indigo-400">
            Step {currentStepIndex} : level trace
          </span>
        </div>
      )}

      {/* Main tree renderer area */}
      <div id="tree-canvas-panel" className="grid grid-cols-1 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-150 h-[480px]">
        
        {/* Tree visual canvas */}
        <div ref={treeContainerRef} className="lg:col-span-3 overflow-auto relative bg-slate-50/70 p-4">
          
          {layoutData.flattenedNodes.length === 0 ? (
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 text-gray-400 gap-2">
              <EyeOff className="h-8 w-8 text-gray-300" />
              <p className="font-semibold text-sm">No evaluated paths match filters.</p>
              <p className="text-xs max-w-xs text-gray-400">
                Try enabling "Show Backtrack Failures" or play/forward the simulation steps above to watch backtracking evaluate.
              </p>
            </div>
          ) : (
            <div 
              className="relative origin-top-left transition-all duration-200" 
              style={{ 
                width: 850 * zoom, 
                height: layoutData.totalHeight * zoom,
              }}
            >
              <div
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top left',
                  width: 850,
                  height: layoutData.totalHeight,
                  position: 'absolute',
                }}
              >
                
                {/* Connection links SVG layer */}
                <svg className="absolute inset-0 pointer-events-none" style={{ width: 850, height: layoutData.totalHeight }}>
                  <defs>
                    <linearGradient id="successGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="failGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#f87171" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>

                  {layoutData.flattenedNodes.map((fn, idx) => {
                    if (fn.parentX === undefined || fn.parentY === undefined) return null;
                    
                    const isPartSuccess = (fn.node as any).isSuccessfulPathPart;
                    const isLinkSuccessful = fn.node.eligible && (isPartSuccess || fn.node.type === 'placement');
                    
                    // Draw beautiful cubic-bezier horizontal curves
                    const controlOffset = 80;
                    const dPath = `M ${fn.parentX} ${fn.parentY} 
                                   C ${fn.parentX + controlOffset} ${fn.parentY}, 
                                     ${fn.x - controlOffset} ${fn.y}, 
                                     ${fn.x} ${fn.y}`;

                    return (
                      <path
                        key={`link-${fn.node.id}`}
                        d={dPath}
                        fill="none"
                        stroke={isLinkSuccessful ? 'url(#successGrad)' : '#cbd5e1'}
                        strokeWidth={isLinkSuccessful ? 2.5 : 1}
                        strokeDasharray={fn.node.eligible ? '0' : '3 3'}
                        className="transition-all duration-350"
                      />
                    );
                  })}
                </svg>

                {/* Graphical Pill nodes layer */}
                {layoutData.flattenedNodes.map((fn) => {
                  const isRoot = fn.node.id === 'root';
                  const isPartSuccess = (fn.node as any).isSuccessfulPathPart;
                  const isSuccessfulNode = fn.node.eligible && (isPartSuccess || fn.node.type === 'placement');
                  const isEvaluating = currentEvaluatingNodeLabel === fn.node.label;
                  const isInspected = inspectedNodeId === fn.node.id;

                  let nodeColorTheme = 'bg-white border-gray-200 text-gray-700 hover:border-gray-400';
                  if (!fn.node.eligible) {
                    nodeColorTheme = 'bg-rose-50 border-rose-200 text-rose-800 hover:border-rose-400';
                  } else if (isSuccessfulNode) {
                    nodeColorTheme = 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100';
                  } else if (isRoot) {
                    nodeColorTheme = 'bg-indigo-950 border-indigo-950 text-white hover:bg-indigo-900';
                  }

                  return (
                    <button
                      key={fn.node.id}
                      id={`tree-node-${fn.node.id}`}
                      type="button"
                      onClick={() => {
                        setInspectedNodeId(fn.node.id);
                      }}
                      style={{
                        left: fn.x,
                        top: fn.y,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`absolute p-1 py-1 px-2.5 rounded-lg border text-left flex items-center gap-1 max-w-[155px] text-[10px] font-medium transition-all duration-300 shadow-2xs z-30 cursor-pointer ${nodeColorTheme} ${
                        isEvaluating ? 'ring-4 ring-indigo-500/30' : ''
                      } ${isInspected ? 'scale-110 ring-2 ring-indigo-600' : ''}`}
                    >
                      {/* Level Icon/Badge indicator */}
                      <span className="flex-shrink-0">
                        {isRoot ? (
                          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse block" />
                        ) : fn.node.eligible ? (
                          <Check className="h-3 w-3 text-emerald-600 stroke-[3]" />
                        ) : (
                          <X className="h-3 w-3 text-rose-500 stroke-[3]" />
                        )}
                      </span>

                      {/* Node text */}
                      <span className="font-semibold truncate leading-tight select-none flex-1">
                        {fn.node.label}
                      </span>

                      {/* Type tags */}
                      {!isRoot && (
                        <span className="text-[7.5px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 border border-gray-150 px-1 rounded-xs flex-shrink-0">
                          {fn.node.type === 'course' ? 'Crs' :
                           fn.node.type === 'certification' ? 'Cert' :
                           fn.node.type === 'scholarship' ? 'Sch' : 'Pl'}
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Labels for standard tree column tiers */}
                <div className="absolute top-0 left-0 right-0 h-6 border-b border-gray-200 bg-gray-100/50 flex text-[9px] font-bold text-gray-500 uppercase tracking-widest pl-[10px] select-none pointer-events-none">
                  <div style={{ left: 50 }} className="absolute">Core / Root</div>
                  <div style={{ left: 235 }} className="absolute">1. Course</div>
                  <div style={{ left: 420 }} className="absolute">2. Cert</div>
                  <div style={{ left: 605 }} className="absolute">3. Scholar</div>
                  <div style={{ left: 790 }} className="absolute">4. Placement</div>
                </div>

              </div>
            </div>
          )}
        </div>

        {/* Tree selected node details debugger panel */}
        <div id="inspector-side-drawer" className="lg:col-span-1 p-5 bg-white space-y-4 overflow-y-auto flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-1.5 border-b border-gray-150 pb-3 mb-4">
              <BookOpen className="h-4 w-4 text-indigo-500" />
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Node Constraint Inspector</h4>
            </div>

            {inspectedNode ? (
              <div className="space-y-4">
                
                {/* Node details */}
                <div className="space-y-1.5">
                  <span className={`inline-block px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-extrabold ${
                    inspectedNode.type === 'start' ? 'bg-gray-100 text-gray-700' :
                    inspectedNode.type === 'course' ? 'bg-indigo-50 text-indigo-700' :
                    inspectedNode.type === 'certification' ? 'bg-teal-50 text-teal-700' :
                    inspectedNode.type === 'scholarship' ? 'bg-amber-50 text-amber-700' : 'bg-purple-50 text-purple-700'
                  }`}>
                    {inspectedNode.type} Node Info
                  </span>
                  <h5 className="text-sm font-bold text-gray-800 tracking-tight leading-snug">
                    {inspectedNode.label}
                  </h5>
                  <p className="text-[10px] text-gray-400">
                    ID: <span className="font-mono">{inspectedNode.id}</span>
                  </p>
                </div>

                {/* Eligibility verdict summary box */}
                <div className={`p-3 rounded-xl border flex gap-2.5 ${
                  inspectedNode.eligible
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-900'
                    : 'bg-rose-50 border-rose-100 text-rose-900'
                }`}>
                  {inspectedNode.eligible ? (
                    <Check className="h-4 w-4 text-emerald-600 s-shrink-0 mt-0.5 stroke-[3]" />
                  ) : (
                    <AlertCircle className="h-4 w-4 text-rose-500 s-shrink-0 mt-0.5 stroke-[3]" />
                  )}
                  <div className="text-xs">
                    <p className="font-bold">{inspectedNode.eligible ? 'Eligibility Met ✔' : 'Pruned & Backtracked ✘'}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
                      {inspectedNode.reason}
                    </p>
                  </div>
                </div>

                {/* Dynamic backtracking trace link explanation */}
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-150 space-y-2 text-[10px] text-gray-600 line-clamp-3">
                  <p className="font-semibold uppercase tracking-wider text-[8px] text-gray-400">Backtracking Execution Role</p>
                  <p className="leading-snug">
                    {inspectedNode.type === 'start' && 'Serves as the root state representing the active profile attributes.'}
                    {inspectedNode.type === 'course' && 'Evaluating if overall programming, maths, and arrears allow placement on this track first.'}
                    {inspectedNode.type === 'certification' && 'Checks if technical certification standards match. If failed, backtracks immediately back to Course slot.'}
                    {inspectedNode.type === 'scholarship' && 'Examines income metrics and percentage averages. Keeps the branch open if qualifications match.'}
                    {inspectedNode.type === 'placement' && 'Final terminal search vertex. High-grade checks completed. Triggers successful path recording.'}
                  </p>
                </div>

              </div>
            ) : (
              <div className="text-center py-10 text-gray-400 space-y-2">
                <AlertCircle className="h-6 w-6 mx-auto text-gray-300" />
                <p className="text-xs font-semibold">Select layout node to audit eligibility parameters</p>
                <p className="text-[10px] text-gray-400 px-4">
                  Selecting items inside the horizontal flowchart tree details performance ranges vs required thresholds.
                </p>
              </div>
            )}
          </div>

          {/* Quick explanation guide footer inside inspector */}
          <div className="bg-slate-50 p-2.5 rounded-lg border border-gray-150 text-[9px] text-gray-400 mt-4 leading-normal select-none uppercase tracking-wide">
            <span className="font-bold text-gray-500 block mb-1 font-sans">Tree Legend Guide</span>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
              <span>Recommended Path Connected (✔)</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="h-2 w-2 rounded-full bg-rose-500 inline-block" />
              <span>Constraint Failed / Backtracked (✘)</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="h-2 w-2 rounded-full bg-gray-400 inline-block" />
              <span>Regular Evaluated Level</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
