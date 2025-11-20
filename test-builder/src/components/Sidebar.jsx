import React from 'react';
import { TOOLBAR_ITEMS } from '../constants/elementTypes';

const Sidebar = ({ onDragStart }) => {
  return (
    <div className="w-64 bg-sidebar-bg text-white flex flex-col h-screen shadow-xl z-20">
      <div className="p-5 border-b border-gray-700">
        <h1 className="text-xl font-bold tracking-wider">Page Builder</h1>
        <p className="text-xs text-gray-400 mt-1">v1.0.2</p>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <h2 className="text-xs uppercase text-gray-500 font-semibold mb-4">Components</h2>
        <div className="grid gap-3">
          {TOOLBAR_ITEMS.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => onDragStart(e, item)}
              className="flex items-center gap-3 p-3 bg-slate-700 rounded-lg cursor-grab hover:bg-accent transition-all duration-200 hover:shadow-lg active:cursor-grabbing border border-transparent hover:border-blue-400"
            >
              {/* İkonlar için basit SVG placeholder kullanıyoruz, proje şişmesin */}
              <div className="w-8 h-8 bg-slate-600 rounded flex items-center justify-center text-xs font-mono">
                {item.label[0]}
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-700">
         <div className="text-xs text-gray-500 text-center">Batuhan Dev © 2025</div>
      </div>
    </div>
  );
};

export default Sidebar;import React from 'react';
import { TOOLBAR_ITEMS } from '../constants/elementTypes';

const Sidebar = ({ onDragStart }) => {
  return (
    <div className="w-64 bg-sidebar-bg text-white flex flex-col h-screen shadow-xl z-20">
      <div className="p-5 border-b border-gray-700">
        <h1 className="text-xl font-bold tracking-wider">Page Builder</h1>
        <p className="text-xs text-gray-400 mt-1">v1.0.2</p>
      </div>
      
      <div className="p-4 flex-1 overflow-y-auto">
        <h2 className="text-xs uppercase text-gray-500 font-semibold mb-4">Components</h2>
        <div className="grid gap-3">
          {TOOLBAR_ITEMS.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => onDragStart(e, item)}
              className="flex items-center gap-3 p-3 bg-slate-700 rounded-lg cursor-grab hover:bg-accent transition-all duration-200 hover:shadow-lg active:cursor-grabbing border border-transparent hover:border-blue-400"
            >
              {/* İkonlar için basit SVG placeholder kullanıyoruz, proje şişmesin */}
              <div className="w-8 h-8 bg-slate-600 rounded flex items-center justify-center text-xs font-mono">
                {item.label[0]}
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-700">
         <div className="text-xs text-gray-500 text-center">Batuhan Dev © 2025</div>
      </div>
    </div>
  );
};

export default Sidebar;