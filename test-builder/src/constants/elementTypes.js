export const ELEMENT_TYPES = {
  HEADER: 'header',
  FOOTER: 'footer',
  CARD: 'card',
  TEXT: 'text-content',
  SLIDER: 'slider'
};

export const TOOLBAR_ITEMS = [
  { type: ELEMENT_TYPES.HEADER, label: 'Header', icon: 'H', defaultSize: { w: '100%', h: 80 } },
  { type: ELEMENT_TYPES.CARD, label: 'Card', icon: 'C', defaultSize: { w: 300, h: 200 } },
  { type: ELEMENT_TYPES.TEXT, label: 'Text Content', icon: 'T', defaultSize: { w: 300, h: 'auto' } },
  { type: ELEMENT_TYPES.SLIDER, label: 'Slider', icon: 'S', defaultSize: { w: '100%', h: 400 } },
  { type: ELEMENT_TYPES.FOOTER, label: 'Footer', icon: 'F', defaultSize: { w: '100%', h: 60 } },
];