import React, { useRef } from 'react';

const Canvas = ({ elements, onDrop, onDragOver, onDragLeave, isDragOver, onSelect, selectedId, onDelete, onDragStartExisting }) => {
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
        onDragLeave={onDragLeave} // Canvas dışına çıkınca sönmesi için
        onDrop={handleDrop}
        // TC-002: Drop Zone Highlight (isDragOver varsa border mavi olur ve arka plan hafif maviye döner)
        className={`w-[1024px] min-h-[800px] shadow-2xl relative transition-all duration-300 ${
            isDragOver 
            ? 'bg-blue-50 border-2 border-blue-400 scale-[1.01]' 
            : 'bg-white border border-transparent'
        }`}
        style={{ 
            // Grid deseni sadece normal durumdayken net görünsün, highlight olunca arka plan rengi baskın olsun
            backgroundImage: isDragOver ? 'none' : 'radial-gradient(#e5e7eb 1px, transparent 1px)', 
            backgroundSize: '20px 20px'
        }}
      >
        {/* "Drop Here" Mesajı - Sadece sürüklerken görünür */}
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
              cursor: 'grab'
            }}
            className={`group hover:border-blue-300 transition-colors ${selectedId === el.id ? 'shadow-lg ring-2 ring-blue-100' : ''}`}
          >
             <div className="w-full h-full bg-gray-50 flex items-center justify-center overflow-hidden relative pointer-events-none border border-gray-200">
                {el.type === 'header' && <div className="w-full h-full bg-slate-800 text-white flex items-center px-4 font-bold">Header</div>}
                {el.type === 'footer' && <div className="w-full h-full bg-slate-900 text-gray-400 flex items-center justify-center text-sm">Footer</div>}
                {el.type === 'card' && <div className="font-bold text-gray-700">Card Component</div>}
                {el.type === 'text-content' && <div className="p-2 text-gray-600 text-sm">Text Content</div>}
                {el.type === 'slider' && <div className="w-full h-full bg-blue-100 text-blue-500 font-bold flex items-center justify-center">SLIDER</div>}
             </div>
             
             {selectedId === el.id && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(el.id); }}
                    className="absolute -top-3 -right-3 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer pointer-events-auto z-50"
                  >
                    ✕
                  </button>
                )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Canvas;