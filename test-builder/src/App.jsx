import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';

// Grid Snap (TC-003)
const GRID_SIZE = 20;
const snapToGrid = (value) => Math.round(value / GRID_SIZE) * GRID_SIZE;

function App() {
  const [elements, setElements] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragType, setDragType] = useState(null); 
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, w: 0, h: 0 });

  // KLAVYE İLE SİLME
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        handleDelete(selectedId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId]);

  const handleDragStartNew = (e, item) => {
    setDraggedItem(item);
    setDragType('new');
    setDragOffset({ x: 0, y: 0 });
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragStartExisting = (e, element) => {
    if (isResizing) {
        e.preventDefault();
        return;
    }
    setDraggedItem(element);
    setDragType('existing');
    const rect = e.target.getBoundingClientRect();
    setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
    e.dataTransfer.dropEffect = dragType === 'new' ? 'copy' : 'move';
  };

  const handleDrop = (x, y) => {
    setIsDragOver(false);
    if (!draggedItem) return;

    let finalX = snapToGrid(x - dragOffset.x);
    let finalY = snapToGrid(y - dragOffset.y);
    if (finalX < 0) finalX = 0;
    if (finalY < 0) finalY = 0;

    if (dragType === 'new') {
      const newElement = {
        id: `elem_${draggedItem.type}_${Date.now()}`,
        type: draggedItem.type,
        position: { x: finalX, y: finalY },
        size: draggedItem.defaultSize,
        zIndex: elements.length + 1, // Yeni eklenen en üste gelir
      };
      setElements([...elements, newElement]);
    } else if (dragType === 'existing') {
      setElements(elements.map(el => 
        el.id === draggedItem.id ? { ...el, position: { x: finalX, y: finalY } } : el
      ));
    }
    setDraggedItem(null);
    setDragType(null);
  };

  const handleResizeStart = (e, element) => {
    e.stopPropagation();
    setIsResizing(true);
    setDraggedItem(element);
    setResizeStart({
        x: e.clientX,
        y: e.clientY,
        w: parseInt(element.size.w) || 100,
        h: parseInt(element.size.h) || 100
    });
  };

  const handleResizeMove = (e) => {
    if (!isResizing || !draggedItem) return;
    const dx = e.clientX - resizeStart.x;
    const dy = e.clientY - resizeStart.y;
    let newW = resizeStart.w + dx;
    let newH = resizeStart.h + dy;
    newW = snapToGrid(newW);
    newH = snapToGrid(newH);
    if (newW < 50) newW = 50;
    if (newH < 50) newH = 50;
    setElements(elements.map(el => el.id === draggedItem.id ? { ...el, size: { w: newW, h: newH } } : el));
  };

  const handleResizeEnd = () => {
    setIsResizing(false);
    setDraggedItem(null);
  };

  const handleBringToFront = () => {
    if (!selectedId) return;
    // En yüksek Z'yi bul ve 1 ekle
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1));
    setElements(elements.map(el => 
        el.id === selectedId ? { ...el, zIndex: maxZ + 1 } : el
    ));
  };

  const handleSendToBack = () => {
    if (!selectedId) return;
    // En düşük Z'yi bul ve 1 çıkar
    const minZ = Math.min(...elements.map(e => e.zIndex || 1));
    // DİKKAT: 1'in altına düşürürsek kaybolur. O yüzden en az 1 olsun diyoruz.
    // Eğer hepsi 1 ise yapacak bir şey yok, zaten en arkadadır.
    let newZ = minZ - 1;
    if (newZ < 1) newZ = 1; // Emniyet kilidi

    setElements(elements.map(el => 
        el.id === selectedId ? { ...el, zIndex: newZ } : el
    ));
  };

  const handleDelete = (id) => {
    setElements(elements.filter(el => el.id !== id));
    setSelectedId(null);
  };

  const handleExport = () => {
    const exportData = {
      project: { name: "Test Builder", created: new Date().toISOString() },
      canvas: { width: 1024, grid: { enabled: true, size: GRID_SIZE } },
      elements: elements
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "layout.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div 
        className="flex h-screen font-sans text-gray-800 overflow-hidden"
        onMouseMove={handleResizeMove}
        onMouseUp={handleResizeEnd}
    >
      <div className="flex-1 flex flex-col h-screen relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
            <div className="flex items-center gap-4">
                <span className="font-bold text-xl text-slate-800">Page Builder</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">DRAFT</span>
                
                {selectedId && (
                    <div className="flex gap-2 ml-8 border-l pl-4 border-gray-300">
                        <button onClick={handleBringToFront} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded border border-gray-300 font-medium">
                            ↑ Öne Getir
                        </button>
                        <button onClick={handleSendToBack} className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded border border-gray-300 font-medium">
                            ↓ Arkaya Gönder
                        </button>
                    </div>
                )}
            </div>
            <button onClick={handleExport} className="px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition-all shadow-lg">
                Export JSON
            </button>
        </header>

        <Canvas 
          elements={elements} 
          onDrop={handleDrop} 
          onDragOver={handleDragOver}
          onDragLeave={() => setIsDragOver(false)}
          isDragOver={isDragOver}
          onSelect={setSelectedId}
          selectedId={selectedId}
          onDelete={handleDelete}
          onDragStartExisting={handleDragStartExisting}
          onResizeStart={handleResizeStart}
        />
      </div>
      <Sidebar onDragStart={handleDragStartNew} />
    </div>
  );
}

export default App;