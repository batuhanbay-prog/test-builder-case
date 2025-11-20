import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';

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

  // Klavye ile Silme
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        handleDelete(selectedId);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId]);

  // --- YENİ SAYFA OLUŞTURMA (TEMİZLEME) ---
  const handleNewPage = () => {
    // Kullanıcıya soralım, yanlışlıkla silmesin
    if (window.confirm("Mevcut çalışma silinecek ve yeni sayfa açılacak. Emin misiniz?")) {
        setElements([]); // Tüm elementleri sil
        setSelectedId(null); // Seçimi kaldır
    }
  };

  const handleDragStartNew = (e, item) => {
    setDraggedItem(item);
    setDragType('new');
    setDragOffset({ x: 0, y: 0 });
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragStartExisting = (e, element) => {
    if (isResizing) { e.preventDefault(); return; }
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
        zIndex: elements.length + 1,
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
    setResizeStart({ x: e.clientX, y: e.clientY, w: parseInt(element.size.w) || 100, h: parseInt(element.size.h) || 100 });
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
    const maxZ = Math.max(...elements.map(e => e.zIndex || 1));
    setElements(elements.map(el => el.id === selectedId ? { ...el, zIndex: maxZ + 1 } : el));
  };

  const handleSendToBack = () => {
    if (!selectedId) return;
    const minZ = Math.min(...elements.map(e => e.zIndex || 1));
    let newZ = minZ - 1;
    if (newZ < 1) newZ = 1; 
    setElements(elements.map(el => el.id === selectedId ? { ...el, zIndex: newZ } : el));
  };

  const handleDelete = (id) => {
    setElements(elements.filter(el => el.id !== id));
    setSelectedId(null);
  };

  const getDefaultContent = (type) => {
    switch (type) {
        case 'header': return { text: "MyWebsite", style: "default" };
        case 'footer': return { copyright: "© 2025 All Rights Reserved", links: [] };
        case 'card': return { title: "New Card Title", description: "Enter description...", image: null };
        case 'text-content': return { html: "Column 1", plainText: "Click to edit this text..." };
        case 'slider': return { items: ["slide1.jpg"] };
        default: return {};
    }
  };

  const handleExport = () => {
    const formattedElements = elements.map(el => ({
        id: el.id,
        type: el.type,
        content: getDefaultContent(el.type), 
        position: { x: el.position.x, y: el.position.y, width: el.size.w, height: el.size.h, zIndex: el.zIndex },
        responsive: { mobile: { width: "100%", hidden: false }, tablet: { width: "100%", hidden: false } }
    }));
    const exportData = {
      project: { name: "Test Builder Layout", version: "1.0", created: new Date().toISOString(), lastModified: new Date().toISOString() },
      canvas: { width: 1024, height: 800, grid: { enabled: true, size: GRID_SIZE, snap: true } },
      elements: formattedElements,
      metadata: { totalElements: elements.length, exportFormat: "json", exportVersion: "2.0" }
    };
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const a = document.createElement('a'); a.href = dataStr; a.download = "layout_tc005.json";
    document.body.appendChild(a); a.click(); a.remove();
  };

  return (
    <div className="flex h-screen font-sans text-gray-800 overflow-hidden bg-[#f3f4f6]" onMouseMove={handleResizeMove} onMouseUp={handleResizeEnd}>
      
      <div className="flex-1 flex flex-col h-screen relative min-w-0">
        
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10 shrink-0">
            <div className="flex items-center gap-4">
                <span className="font-bold text-xl text-slate-800 tracking-wide">TEST BUILDER</span>
            </div>
            <div className="flex items-center gap-3">
                 {selectedId && (
                    <div className="flex gap-1 mr-4 bg-gray-100 p-1 rounded-lg border border-gray-200">
                        <button onClick={handleBringToFront} className="p-2 hover:bg-white rounded text-gray-600 hover:text-blue-600 transition-colors" title="Öne Getir">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 10h8m-8 4h8m-8-8h8m-8 12h8"/></svg> ↑
                        </button>
                        <button onClick={handleSendToBack} className="p-2 hover:bg-white rounded text-gray-600 hover:text-blue-600 transition-colors" title="Arkaya Gönder">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 10h8m-8 4h8m-8-8h8m-8 12h8"/></svg> ↓
                        </button>
                        <button onClick={() => handleDelete(selectedId)} className="p-2 hover:bg-red-50 rounded text-gray-600 hover:text-red-500 transition-colors" title="Sil">
                           🗑️
                        </button>
                    </div>
                )}
                <button onClick={handleExport} className="px-4 py-2 text-sm font-medium bg-[#111827] text-white rounded-md hover:bg-black transition-all shadow-lg flex items-center gap-2">
                    <span>Export JSON</span>
                </button>
            </div>
        </header>

        <div className="flex-1 overflow-auto p-8 flex justify-center bg-gray-100 relative">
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
            onBringToFront={handleBringToFront}
            onSendToBack={handleSendToBack}
            />
        </div>
      </div>
      
      {/* onNewPage prop'unu buraya ekledik */}
      <Sidebar onDragStart={handleDragStartNew} onNewPage={handleNewPage} />
      
    </div>
  );
}

export default App;