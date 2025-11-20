import React from 'react';
import { TOOLBAR_ITEMS } from '../constants/elementTypes';
import { FilePlus } from 'lucide-react';

const Sidebar = ({ onDragStart, onNewPage }) => { // <-- onNewPage'i buraya ekledik
  return (
    <div className="w-96 bg-[#111827] text-white flex flex-col h-screen border-l border-gray-800 shrink-0 shadow-2xl z-20">
      
      {/* Üst Başlık */}
      <div className="p-6 pb-4">
        <h1 className="text-xl font-bold text-blue-500 mb-6 tracking-tight">Components</h1>
        
        {/* New Page Butonu */}
        <div 
            onClick={onNewPage} // <-- Tıklayınca fonksiyon çalışacak
            className="bg-[#1f2937] p-4 rounded-lg flex items-center justify-between border border-gray-700 mb-2 cursor-pointer hover:border-blue-500 transition-colors group active:scale-95"
        >
            <span className="text-sm font-medium text-gray-300 group-hover:text-white">New Page</span>
            <FilePlus size={18} className="text-gray-500 group-hover:text-blue-400"/>
        </div>
      </div>

      {/* Bileşen Listesi */}
      <div className="px-6 flex-1 overflow-y-auto custom-scrollbar">
        <div className="space-y-4">
          {TOOLBAR_ITEMS.map((item) => (
            <div
              key={item.type}
              draggable
              onDragStart={(e) => onDragStart(e, item)}
              className="flex items-start gap-4 p-4 bg-[#1f2937] rounded-xl cursor-grab hover:bg-[#374151] hover:shadow-lg active:cursor-grabbing border border-gray-800 hover:border-blue-500/50 transition-all group"
            >
              <div className="p-3 bg-[#111827] rounded-lg text-blue-400 group-hover:text-white group-hover:bg-blue-600 transition-colors">
                <item.icon size={24} />
              </div>
              
              <div>
                  <span className="block text-base font-semibold text-gray-200 group-hover:text-white">{item.label}</span>
                  <span className="text-xs text-gray-500 mt-1">{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-800 text-center">
         <p className="text-[10px] text-gray-600">Batuhan Dev © 2025</p>
      </div>
    </div>
  );
};

export default Sidebar;