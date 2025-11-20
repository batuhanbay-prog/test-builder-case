import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';

// TC-003: Grid Snap
const GRID_SIZE = 20;
const snapToGrid = (value) => Math.round(value / GRID_SIZE) * GRID_SIZE;

function App() {
  const [elements, setElements] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragType, setDragType] = useState(null); 
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [selectedId, setSelectedId] = useState(null);
  
  // TC-002: Drop Zone Highlight için State
  const [isDragOver, setIsDragOver] = useState(false);

  // 1. Yeni eleman sürükleme (TC-001: Başlatma)
  const handleDragStartNew = (e, item) => {
    setDraggedItem(item);
    setDragType('new');
    setDragOffset({ x: 0, y: 0 });
    e.dataTransfer.effectAllowed = 'copy'; // Yeni ise kopyala ikonu
  };

  // 2. Mevcut elemanı taşıma
  const handleDragStartExisting = (e, element) => {
    setDraggedItem(element);
    setDragType('existing');
    const rect = e.target.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    e.dataTransfer.effectAllowed = 'move'; // Mevcutsa taşıma ikonu
  };

  // TC-002: Drop Zone Algılama ve Cursor Ayarı
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true); // Canvas üzerindeyiz, highlight yak
    
    // Cursor ikonunu zorla
    if (dragType === 'new') {
        e.dataTransfer.dropEffect = 'copy';
    } else {
        e.dataTransfer.dropEffect = 'move';
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false); // Canvas'tan çıktık, highlight söndür
  };

  const handleDrop = (x, y) => {
    setIsDragOver(false); // Bıraktık, highlight söndür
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
        zIndex: elements.length + 1,
      };
      setElements([...elements, newElement]);
    } else if (dragType === 'existing') {
      setElements(elements.map(el => 
        el.id === draggedItem.id 
          ? { ...el, position: { x: finalX, y: finalY } } 
          : el
      ));
    }
    setDraggedItem(null);
    setDragType(null);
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
    <div className="flex h-screen font-sans text-gray-800 overflow-hidden">
      <div className="flex-1 flex flex-col h-screen relative">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
            <div className="flex items-center gap-4">
                <span className="font-bold text-xl text-slate-800">Page Builder</span>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">DRAFT</span>
            </div>
            <button 
                onClick={handleExport}
                className="px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition-all shadow-lg"
            >
                Export JSON
            </button>
        </header>

        <Canvas 
          elements={elements} 
          onDrop={handleDrop} 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave} 
          isDragOver={isDragOver}       
          onSelect={setSelectedId}
          selectedId={selectedId}
          onDelete={handleDelete}
          onDragStartExisting={handleDragStartExisting}
        />
      </div>
      <Sidebar onDragStart={handleDragStartNew} />
    </div>
  );
}

export default App;