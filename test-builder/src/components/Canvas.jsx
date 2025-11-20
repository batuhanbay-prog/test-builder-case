import React, { useRef } from 'react';

const Canvas = ({ elements, onDrop, onDragOver, onDragLeave, isDragOver, onSelect, selectedId, onDelete, onDragStartExisting, onResizeStart }) => {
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
      className="flex-1 bg-gray-100 p-8 overflow-auto relative h-full flex justify-center"
      onClick={() => onSelect(null)}
    >
      <div 
        ref={canvasRef}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={handleDrop}
        className={`w-[1024px] min-h-[800px] shadow-2xl relative transition-all duration-300 ${
            isDragOver ? 'bg-blue-50 border-2 border-blue-400 scale-[1.01]' : 'bg-white border border-transparent'
        }`}
        style={{ 
            backgroundImage: isDragOver ? 'none' : 'radial-gradient(#e5e7eb 1px, transparent 1px)', 
            backgroundSize: '20px 20px'
        }}
      >
        {isDragOver && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                <div className="bg-blue-500 text-white px-6 py-3 rounded-full font-bold shadow-xl animate-bounce">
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
              border: selectedId === el.id ? '2px solid #3b82f6' : '1px dashed transparent',
              cursor: 'move'
            }}
            className={`group transition-colors ${selectedId === el.id ? 'ring-2 ring-blue-100' : ''}`}
          >
             {/* İÇERİK TASARIMLARI (Referansa Benzetildi) */}
             <div className="w-full h-full overflow-hidden relative pointer-events-none select-none">
                
                {/* HEADER */}
                {el.type === 'header' && (
                    <div className="w-full h-full bg-slate-800 text-white flex items-center justify-between px-6 shadow-md">
                        <span className="font-bold text-lg tracking-tight">MyWebsite</span>
                        <nav className="text-xs text-gray-400 flex gap-4">
                            <span>Home</span><span>About Us</span><span>Contact</span>
                        </nav>
                    </div>
                )}

                {/* FOOTER */}
                {el.type === 'footer' && (
                    <div className="w-full h-full bg-slate-900 text-gray-500 flex items-center justify-center text-xs border-t border-slate-700">
                        © 2025 All Rights Reserved
                    </div>
                )}

                {/* CARD (Referanstaki gibi gölgeli ve beyaz) */}
                {el.type === 'card' && (
                    <div className="w-full h-full bg-white rounded-lg shadow-md border border-gray-100 p-4 flex flex-col items-center text-center justify-center">
                        <div className="w-8 h-8 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-2">
                           📌
                        </div>
                        <h3 className="font-bold text-gray-800 text-sm">Content Card</h3>
                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">Content description will be placed here...</p>
                    </div>
                )}

                {/* TEXT CONTENT */}
                {el.type === 'text-content' && (
                    <div className="w-full h-full bg-white border border-gray-200 rounded p-4 shadow-sm">
                        <h4 className="font-bold text-gray-700 text-sm mb-2">Column 1</h4>
                        <p className="text-xs text-gray-400 italic">Click to edit this text...</p>
                    </div>
                )}

                {/* SLIDER */}
                {el.type === 'slider' && (
                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-inner">
                        <span className="text-white font-bold text-2xl opacity-20 tracking-widest">IMAGE SLIDER</span>
                    </div>
                )}
             </div>
             
             {/* KONTROLLER */}
             {selectedId === el.id && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(el.id); }}
                    className="absolute -top-3 -right-3 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer pointer-events-auto z-50 shadow-md"
                  >
                    ✕
                  </button>

                  {el.size.w !== '100%' && (
                      <div 
                        onMouseDown={(e) => onResizeStart(e, el)}
                        draggable={false}
                        className="absolute -bottom-2 -right-2 w-4 h-4 bg-white border-2 border-blue-500 rounded-full cursor-se-resize z-50 hover:bg-blue-100 shadow-sm"
                      />
                  )}
                </>
             )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Canvas;