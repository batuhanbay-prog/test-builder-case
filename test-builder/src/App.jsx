import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';

function App() {
  const [elements, setElements] = useState([]);
  const [draggedItem, setDraggedItem] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  // Sürükleme başladığında (Sidebar'dan)
  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'copy';
  };

  // Canvas üzerine gelindiğinde
  const handleDragOver = (e) => {
    e.preventDefault(); // Drop'a izin ver
    e.dataTransfer.dropEffect = 'copy';
  };

  // Bırakıldığında (Drop)
  const handleDrop = (x, y) => {
    if (!draggedItem) return;

    const newElement = {
      id: `elem_${draggedItem.type}_${Date.now()}`, // Unique ID
      type: draggedItem.type,
      content: { title: 'New Element', description: '...' },
      position: { x, y },
      size: draggedItem.defaultSize,
      zIndex: elements.length + 1,
      responsive: { mobile: { w: '100%' } } // Örnek data
    };

    setElements([...elements, newElement]);
    setDraggedItem(null); // Reset
  };

  const handleDelete = (id) => {
    setElements(elements.filter(el => el.id !== id));
    setSelectedId(null);
  };

  // JSON Export (Resim 2'deki formata uygun)
  const handleExport = () => {
    const exportData = {
      project: {
        name: "Test Builder Layout",
        version: "1.0",
        created: new Date().toISOString(),
      },
      elements: elements,
      metadata: {
        totalElements: elements.length,
        exportFormat: "json"
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "layout_config.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="flex h-screen font-sans text-gray-800">
      <Sidebar onDragStart={handleDragStart} />
      
      <div className="flex-1 flex flex-col h-screen">
        {/* Üst Bar (Nav) */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
            <div className="flex items-center gap-4">
                <span className="font-bold text-lg text-gray-700">My New Page</span>
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Draft</span>
            </div>
            <div className="flex gap-3">
                <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">Preview</button>
                <button 
                    onClick={handleExport}
                    className="px-4 py-2 text-sm font-medium bg-accent text-white rounded hover:bg-blue-600 transition-colors shadow-sm flex items-center gap-2"
                >
                    <span>Export JSON</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                </button>
            </div>
        </header>

        <Canvas 
          elements={elements} 
          onDrop={handleDrop} 
          onDragOver={handleDragOver}
          onSelect={setSelectedId}
          selectedId={selectedId}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;