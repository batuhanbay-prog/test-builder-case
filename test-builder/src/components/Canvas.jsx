import React, { useRef } from 'react';

const Canvas = ({ elements, onDrop, onDragOver, onSelect, selectedId, onDelete }) => {
  const canvasRef = useRef(null);

  // Drop işlemi sırasında koordinat hesaplama (TC-003)
  const handleDrop = (e) => {
    e.preventDefault();
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // Canvas içindeki X
    const y = e.clientY - rect.top;  // Canvas içindeki Y

    onDrop(x, y);
  };

  return (
    <div 
      className="flex-1 bg-gray-100 p-8 overflow-auto relative h-screen flex justify-center"
      onClick={() => onSelect(null)} // Boşluğa tıklayınca seçimi kaldır
    >
      {/* Çizim Alanı (Paper) */}
      <div 
        ref={canvasRef}
        onDragOver={onDragOver}
        onDrop={handleDrop}
        className="bg-white w-[1024px] min-h-[800px] shadow-2xl relative transition-all duration-300"
        style={{ 
            backgroundImage: 'radial-gradient(#e5e7eb 1px, transparent 1px)', 
            backgroundSize: '20px 20px' // Grid görünümü
        }}
      >
        {elements.map((el) => (
          <div
            key={el.id}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(el.id);
            }}
            style={{
              position: 'absolute',
              left: el.position.x,
              top: el.position.y,
              width: el.size.w,
              height: el.size.h,
              zIndex: el.zIndex || 1,
              border: selectedId === el.id ? '2px solid #3b82f6' : '1px dashed transparent',
              cursor: 'move' // Taşınabilir imleci
            }}
            className={`group hover:border-blue-300 transition-colors ${selectedId === el.id ? 'shadow-lg ring-2 ring-blue-100' : ''}`}
          >
             {/* Element İçeriği Render */}
             <div className="w-full h-full bg-gray-50 flex items-center justify-center overflow-hidden rounded relative">
                {el.type === 'header' && <div className="w-full h-full bg-slate-800 text-white flex items-center px-4 font-bold">Header Alanı</div>}
                {el.type === 'footer' && <div className="w-full h-full bg-slate-900 text-gray-400 flex items-center justify-center text-sm">Footer Alanı</div>}
                {el.type === 'card' && (
                    <div className="p-4 text-center border border-gray-200 bg-white w-full h-full shadow-sm">
                        <div className="w-full h-1/2 bg-gray-200 mb-2 rounded"></div>
                        <h3 className="font-bold text-gray-700">Card Title</h3>
                    </div>
                )}
                {el.type === 'text-content' && <div className="p-2 text-gray-600 text-sm">Buraya metin içeriği gelecek...</div>}
                {el.type === 'slider' && <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500 font-bold text-xl">SLIDER ALANI</div>}
                
                {/* Silme Butonu (Sadece seçiliyken görünür) */}
                {selectedId === el.id && (
                  <button 
                    onClick={() => onDelete(el.id)}
                    className="absolute -top-3 -right-3 bg-red-500 text-white w-6 h-6 rounded-full text-xs flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                  >
                    X
                  </button>
                )}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Canvas;