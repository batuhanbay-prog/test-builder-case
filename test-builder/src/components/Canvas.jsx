import React, { useRef } from 'react';
import { Trash2, GripHorizontal, ArrowUp, ArrowDown } from 'lucide-react';

const Canvas = ({ elements, onDrop, onDragOver, onDragLeave, isDragOver, onSelect, selectedId, onDelete, onDragStartExisting, onResizeStart, onBringToFront, onSendToBack }) => {
  const canvasRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const y = e.clientY - rect.top;
    onDrop(x, y);
  };

  return (
    <div 
      className="min-w-[1024px] min-h-[800px] bg-white shadow-xl relative transition-all duration-300"
      ref={canvasRef}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={handleDrop}
      onClick={(e) => { e.stopPropagation(); onSelect(null); }}
      style={{ 
          backgroundImage: isDragOver ? 'none' : 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)', 
          backgroundSize: '24px 24px',
          backgroundColor: isDragOver ? '#eff6ff' : '#ffffff',
          border: isDragOver ? '2px dashed #3b82f6' : 'none'
      }}
    >
        {isDragOver && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                <div className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-2xl animate-bounce text-lg">
                    Drop Element Here
                </div>
            </div>
        )}

        {elements.map((el) => (
          <div
            key={el.id}
            draggable 
            onDragStart={(e) => onDragStartExisting(e, el)}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(el.id);
            }}
            style={{
              position: 'absolute',
              left: el.size.w === '100%' ? 0 : el.position.x,
              top: el.position.y,
              width: el.size.w,
              height: el.size.h,
              zIndex: el.zIndex || 1,
              cursor: 'move'
            }}
            className={`group outline-none ${
                selectedId === el.id ? 'ring-2 ring-blue-500 z-50' : 'hover:ring-1 hover:ring-blue-300/50'
            }`}
          >
             {/* --- KONTROL ÇUBUĞU (TOOLBAR) --- */}
             {selectedId === el.id && (
                <div className="absolute -top-9 right-0 flex items-center bg-[#1e293b] rounded-t-lg shadow-lg overflow-hidden z-[60]">
                    
                    {/* Eleman Adı */}
                    <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-gray-300 border-r border-gray-600 cursor-grab active:cursor-grabbing">
                        <GripHorizontal size={14} />
                        <span className="uppercase tracking-wider">{el.type}</span>
                    </div>

                    {/* Öne Getir Butonu */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); onBringToFront(); }}
                        className="p-1.5 bg-[#1e293b] text-blue-400 hover:bg-[#334155] hover:text-blue-300 transition-colors border-r border-gray-600"
                        title="Bring to Front"
                    >
                        <ArrowUp size={16} />
                    </button>

                    {/* Arkaya Gönder Butonu */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); onSendToBack(); }}
                        className="p-1.5 bg-[#1e293b] text-blue-400 hover:bg-[#334155] hover:text-blue-300 transition-colors border-r border-gray-600"
                        title="Send to Back"
                    >
                        <ArrowDown size={16} />
                    </button>

                    {/* Silme Butonu */}
                    <button 
                        onClick={(e) => { e.stopPropagation(); onDelete(el.id); }}
                        className="p-1.5 bg-[#1e293b] text-red-400 hover:bg-red-900/50 hover:text-red-300 transition-colors"
                        title="Delete"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
             )}

             <div className="w-full h-full overflow-hidden relative pointer-events-none select-none bg-white/0">
                {el.type === 'header' && (
                    <div className="w-full h-full bg-[#0f172a] text-white flex items-center justify-between px-8 shadow-md">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">🚀</span>
                            <span className="font-bold text-xl tracking-tight">MyWebsite</span>
                        </div>
                        <nav className="text-sm text-gray-300 flex gap-6 font-medium">
                            <span className="hover:text-white">Home</span>
                            <span className="hover:text-white">About Us</span>
                            <span className="hover:text-white">Contact</span>
                        </nav>
                    </div>
                )}

                {el.type === 'footer' && (
                    <div className="w-full h-full bg-[#0f172a] text-slate-400 flex items-center justify-center text-sm border-t border-slate-800">
                        © 2025 MyWebsite All Rights Reserved
                    </div>
                )}

                {el.type === 'card' && (
                    <div className="w-full h-full bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100 p-6 flex flex-col items-center text-center justify-center">
                        <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4 shadow-sm">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"></path></svg>
                        </div>
                        <h3 className="font-bold text-slate-800 text-lg mb-2">Content Card</h3>
                        <p className="text-sm text-slate-400 leading-relaxed px-4">Content description will be placed here...</p>
                    </div>
                )}

                {el.type === 'text-content' && (
                    <div className="w-full h-full bg-white border border-dashed border-slate-300 rounded-lg p-6 hover:bg-slate-50 transition-colors">
                        <h4 className="font-bold text-slate-700 text-xl mb-2">Column 1</h4>
                        <p className="text-slate-400 italic">Click to edit this text...</p>
                    </div>
                )}

                {el.type === 'slider' && (
                    <div className="w-full h-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 flex items-center justify-center shadow-inner relative">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <span className="text-white/90 font-bold text-3xl tracking-[0.2em] z-10">IMAGE SLIDER</span>
                    </div>
                )}
             </div>
             
             {selectedId === el.id && el.size.w !== '100%' && (
                  <div 
                    onMouseDown={(e) => onResizeStart(e, el)}
                    draggable={false}
                    className="absolute -bottom-1.5 -right-1.5 w-4 h-4 bg-blue-500 border-2 border-white rounded-full cursor-se-resize z-50 shadow-md"
                  />
             )}
          </div>
        ))}
    </div>
  );
};

export default Canvas;