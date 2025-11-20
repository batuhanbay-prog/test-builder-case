// src/constants/elementTypes.js
import { LayoutTemplate, Type, Image, Square, PanelBottom } from 'lucide-react';

export const ELEMENT_TYPES = {
  HEADER: 'header',
  FOOTER: 'footer',
  CARD: 'card',
  TEXT: 'text-content',
  SLIDER: 'slider'
};

export const TOOLBAR_ITEMS = [
  { 
    type: ELEMENT_TYPES.HEADER, 
    label: 'Header', 
    icon: LayoutTemplate, 
    description: 'Page header', 
    defaultSize: { w: '100%', h: 80 } 
  },
  { 
    type: ELEMENT_TYPES.CARD, 
    label: 'Card', 
    icon: Square, 
    description: 'Content box', 
    defaultSize: { w: 300, h: 200 } 
  },
  { 
    type: ELEMENT_TYPES.TEXT, 
    label: 'Text Content', 
    icon: Type, 
    description: 'Rich text area', 
    defaultSize: { w: 300, h: 'auto' } 
  },
  { 
    type: ELEMENT_TYPES.SLIDER, 
    label: 'Slider', 
    icon: Image, 
    description: 'Image carousel', 
    defaultSize: { w: '100%', h: 400 } 
  },
  { 
    type: ELEMENT_TYPES.FOOTER, 
    label: 'Footer', 
    icon: PanelBottom, // <-- DEĞİŞEN KISIM BURASI (LayoutEnd yerine PanelBottom)
    description: 'Page footer', 
    defaultSize: { w: '100%', h: 60 } 
  },
];