export const ELEMENT_TYPES = {
  HEADER: 'header',
  FOOTER: 'footer',
  CARD: 'card',
  TEXT: 'text-content',
  SLIDER: 'slider'
};

// Sidebar'da görünecek araçlar
export const TOOLBAR_ITEMS = [
  { type: ELEMENT_TYPES.HEADER, label: 'Header', icon: 'LayoutTop', defaultSize: { w: '100%', h: 80 } },
  { type: ELEMENT_TYPES.CARD, label: 'Card', icon: 'Square', defaultSize: { w: 300, h: 200 } },
  { type: ELEMENT_TYPES.TEXT, label: 'Text Content', icon: 'Type', defaultSize: { w: 400, h: 100 } },
  { type: ELEMENT_TYPES.SLIDER, label: 'Slider', icon: 'Image', defaultSize: { w: '100%', h: 400 } },
  { type: ELEMENT_TYPES.FOOTER, label: 'Footer', icon: 'LayoutBottom', defaultSize: { w: '100%', h: 60 } },
];