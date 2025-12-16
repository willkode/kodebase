import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Color palette for different page groups
const colorPalette = [
  { bg: 'bg-orange-500', border: 'border-orange-500', light: 'bg-orange-100', text: 'text-orange-600' },
  { bg: 'bg-blue-500', border: 'border-blue-500', light: 'bg-blue-100', text: 'text-blue-600' },
  { bg: 'bg-green-500', border: 'border-green-500', light: 'bg-green-100', text: 'text-green-600' },
  { bg: 'bg-purple-500', border: 'border-purple-500', light: 'bg-purple-100', text: 'text-purple-600' },
  { bg: 'bg-pink-500', border: 'border-pink-500', light: 'bg-pink-100', text: 'text-pink-600' },
  { bg: 'bg-cyan-500', border: 'border-cyan-500', light: 'bg-cyan-100', text: 'text-cyan-600' },
  { bg: 'bg-amber-500', border: 'border-amber-500', light: 'bg-amber-100', text: 'text-amber-600' },
];

// Node component for sitemap items
function SitemapNode({ item, colorIndex, isRoot, isChild, tasks }) {
  const colors = colorPalette[colorIndex % colorPalette.length];
  const linkedTasks = tasks?.filter(t => t.map_item_id === item.id) || [];
  const completedTasks = linkedTasks.filter(t => t.status === 'done').length;
  const hasProgress = linkedTasks.length > 0;
  const progressPercent = hasProgress ? Math.round((completedTasks / linkedTasks.length) * 100) : 0;

  if (isRoot) {
    return (
      <div className="flex flex-col items-center">
        <div className={`px-6 py-3 ${colors.bg} rounded-lg shadow-lg min-w-[120px] text-center`}>
          <span className="text-white font-semibold text-sm">{item.title}</span>
          {hasProgress && (
            <div className="mt-1.5 flex items-center justify-center gap-1.5">
              <div className="w-12 h-1 bg-white/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-[10px] text-white/80">{completedTasks}/{linkedTasks.length}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`px-4 py-2 bg-white border-2 ${isChild ? 'border-gray-300' : colors.border} rounded-lg shadow-sm min-w-[100px] text-center hover:shadow-md transition-shadow`}>
      <span className={`${isChild ? 'text-gray-700' : colors.text} font-medium text-xs`}>{item.title}</span>
      {hasProgress && (
        <div className="mt-1 flex items-center justify-center gap-1">
          <div className="w-10 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full ${progressPercent === 100 ? 'bg-green-500' : 'bg-blue-500'} rounded-full`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[9px] text-gray-500">{completedTasks}/{linkedTasks.length}</span>
        </div>
      )}
    </div>
  );
}

// Column of children with connector lines
function ChildColumn({ children, colorIndex, tasks }) {
  const colors = colorPalette[colorIndex % colorPalette.length];
  
  return (
    <div className="flex flex-col items-center">
      {/* Vertical line from parent */}
      <div className={`w-0.5 h-4 ${colors.bg}`} />
      
      {/* Children container */}
      <div className="relative">
        {/* Horizontal connector line */}
        {children.length > 1 && (
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-0.5 ${colors.bg}`} 
               style={{ width: `calc(100% - 40px)` }} />
        )}
        
        <div className="flex gap-3">
          {children.map((child, idx) => (
            <div key={child.id} className="flex flex-col items-center">
              {/* Vertical connector to each child */}
              <div className={`w-0.5 h-4 ${colors.bg}`} />
              <SitemapNode item={child} colorIndex={colorIndex} isChild={true} tasks={tasks} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function MVPChartView({ mvpItems, tasks, projectName }) {
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Organize items into a hierarchical structure
  // Features and user_flows become main pages, technical_requirements and nice_to_have become sub-items
  const mainPages = mvpItems.filter(item => 
    item.type === 'feature' || item.type === 'user_flow'
  ).sort((a, b) => (a.order_index || 0) - (b.order_index || 0));

  const supportItems = mvpItems.filter(item => 
    item.type === 'technical_requirement' || item.type === 'nice_to_have'
  );

  // Group support items by their group field or distribute evenly
  const groupedSupport = {};
  supportItems.forEach(item => {
    const group = item.group || 'Other';
    if (!groupedSupport[group]) groupedSupport[group] = [];
    groupedSupport[group].push(item);
  });

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 20, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 20, 50));
  const handleReset = () => {
    setZoom(100);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e) => {
    if (e.target === containerRef.current || e.target.closest('.sitemap-content')) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="relative h-full w-full bg-gray-50 rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-white rounded-lg shadow-md p-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleZoomOut}
          className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        >
          <ZoomOut className="w-4 h-4" />
        </Button>
        <span className="text-xs font-medium text-gray-600 min-w-[40px] text-center">{zoom}%</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleZoomIn}
          className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        >
          <ZoomIn className="w-4 h-4" />
        </Button>
        <div className="w-px h-5 bg-gray-300" />
        <Button
          variant="ghost"
          size="sm"
          onClick={handleReset}
          className="h-8 w-8 p-0 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      {/* Sitemap Canvas */}
      <div
        ref={containerRef}
        className="w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="sitemap-content min-w-max min-h-full p-12"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
            transformOrigin: 'center center',
            transition: isDragging ? 'none' : 'transform 0.2s ease-out'
          }}
        >
          {/* Root Node - Project Name */}
          <div className="flex flex-col items-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-8 py-4 bg-blue-600 rounded-xl shadow-lg"
            >
              <span className="text-white font-bold text-lg">{projectName || 'Home'}</span>
            </motion.div>
            
            {/* Vertical connector */}
            {mainPages.length > 0 && (
              <div className="w-0.5 h-8 bg-gray-400" />
            )}
          </div>

          {/* Main Pages Row */}
          {mainPages.length > 0 && (
            <div className="flex flex-col items-center">
              {/* Horizontal connector line */}
              <div className="relative w-full flex justify-center mb-4">
                {mainPages.length > 1 && (
                  <div 
                    className="absolute top-0 h-0.5 bg-gray-400"
                    style={{ 
                      width: `${(mainPages.length - 1) * 180}px`,
                      left: '50%',
                      transform: 'translateX(-50%)'
                    }}
                  />
                )}
                
                {/* Vertical connectors to each main page */}
                <div className="flex gap-6" style={{ gap: '140px' }}>
                  {mainPages.map((page, idx) => (
                    <div key={page.id} className="flex flex-col items-center">
                      <div className="w-0.5 h-4 bg-gray-400" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Main page nodes with their children */}
              <div className="flex gap-6" style={{ gap: '40px' }}>
                {mainPages.map((page, idx) => {
                  // Find related support items (by group matching or assign round-robin)
                  const relatedItems = supportItems.filter(item => 
                    item.group === page.title || item.group === page.id
                  );
                  
                  // If no explicit grouping, distribute items
                  const assignedItems = relatedItems.length > 0 
                    ? relatedItems 
                    : supportItems.filter((_, i) => i % mainPages.length === idx);

                  return (
                    <motion.div
                      key={page.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex flex-col items-center"
                    >
                      {/* Main page node */}
                      <SitemapNode item={page} colorIndex={idx} isRoot={true} tasks={tasks} />
                      
                      {/* Children */}
                      {assignedItems.length > 0 && (
                        <div className="mt-2">
                          <div className={`w-0.5 h-4 mx-auto ${colorPalette[idx % colorPalette.length].bg}`} />
                          <div className="flex flex-col gap-2">
                            {assignedItems.slice(0, 6).map((child, childIdx) => (
                              <motion.div
                                key={child.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 + childIdx * 0.05 }}
                                className="flex items-center"
                              >
                                {/* Horizontal connector */}
                                <div className={`w-4 h-0.5 ${colorPalette[idx % colorPalette.length].bg}`} />
                                <SitemapNode item={child} colorIndex={idx} isChild={true} tasks={tasks} />
                              </motion.div>
                            ))}
                            {assignedItems.length > 6 && (
                              <div className="flex items-center">
                                <div className={`w-4 h-0.5 ${colorPalette[idx % colorPalette.length].bg}`} />
                                <div className="px-3 py-1 bg-gray-100 border border-gray-300 rounded text-xs text-gray-500">
                                  +{assignedItems.length - 6} more
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Empty state */}
          {mainPages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-gray-400 text-center">
                <p className="text-lg font-medium mb-2">No pages mapped yet</p>
                <p className="text-sm">Add features and user flows to see your sitemap</p>
              </div>
            </div>
          )}

          {/* Legend */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-600 rounded" />
              <span className="text-gray-600">Home/Root</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded" />
              <span className="text-gray-600">Main Pages</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-white border-2 border-gray-300 rounded" />
              <span className="text-gray-600">Sub-pages/Features</span>
            </div>
            <div className="h-4 w-px bg-gray-300" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-1 bg-green-500 rounded-full" />
              <span className="text-gray-600">Complete</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-1 bg-blue-500 rounded-full" />
              <span className="text-gray-600">In Progress</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}