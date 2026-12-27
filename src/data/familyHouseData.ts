import type { ShelfItemDef, ShelfSectionLabel } from '../types';

export interface HouseIntroLine {
  speaker: 'bella' | 'pip';
  text: string;
  buttonLabel: string;
  bellaMood: 'idle' | 'greeting' | 'talking' | 'happy' | 'celebrating';
  pipMood: 'happy' | 'excited' | 'encouraging';
}

export const HOUSE_INTRO_LINES: HouseIntroLine[] = [
  {
    speaker: 'bella',
    text: 'Hello, little friend! Welcome to my home!',
    buttonLabel: 'Next →',
    bellaMood: 'greeting',
    pipMood: 'happy',
  },
  {
    speaker: 'pip',
    text: 'What a lovely home!',
    buttonLabel: 'Next →',
    bellaMood: 'happy',
    pipMood: 'excited',
  },
  {
    speaker: 'bella',
    text: 'I have some daily tasks to finish. Can you help me?',
    buttonLabel: 'Next →',
    bellaMood: 'talking',
    pipMood: 'happy',
  },
  {
    speaker: 'pip',
    text: "Of course! Let's learn how to take care of our home!",
    buttonLabel: 'Next →',
    bellaMood: 'happy',
    pipMood: 'encouraging',
  },
  {
    speaker: 'bella',
    text: "I'll tell you what we need to do. Find the correct objects and put them into the task basket!",
    buttonLabel: "Let's Go!",
    bellaMood: 'talking',
    pipMood: 'excited',
  },
];

export interface HouseTaskDef {
  id: string;
  taskNumber: number;
  title: string;
  situation: string;
  instruction: string;
  bellaIntro: string;
  bellaComplete: string;
  requiredObjectIds: string[];
  hintsByObjectId: Record<string, string>;
}

export const HOUSE_TASKS: HouseTaskDef[] = [
  {
    id: 'brush_teeth',
    taskNumber: 1,
    title: 'Brush Your Teeth',
    situation: 'We need to keep our teeth clean and healthy.',
    instruction: 'Find the things we use to brush our teeth.',
    bellaIntro:
      'We need to keep our teeth clean. Can you find the things we use to brush our teeth?',
    bellaComplete: 'Wonderful! Now we have what we need to brush our teeth!',
    requiredObjectIds: ['toothbrush', 'toothpaste'],
    hintsByObjectId: {
      toothbrush: 'One of these objects has small bristles that help clean our teeth!',
      toothpaste: 'Look for a minty tube we squeeze onto our brush to keep teeth strong!',
    },
  },
  {
    id: 'clean_floor',
    taskNumber: 2,
    title: 'Clean the Floor',
    situation: 'The floor has dust and needs a tidy sweep.',
    instruction: 'Find the right cleaning tools for the floor.',
    bellaIntro: 'Oh! The floor needs cleaning. Can you find the right cleaning tools?',
    bellaComplete: 'Great job! These tools help us keep our floor clean!',
    requiredObjectIds: ['broom', 'dustpan'],
    hintsByObjectId: {
      broom: 'Look for a tall wooden tool with straw bristles for sweeping the floor!',
      dustpan: 'Look for a flat scoop with a handle that collects swept-up dirt!',
    },
  },
  {
    id: 'wash_hands',
    taskNumber: 3,
    title: 'Wash Your Hands',
    situation: 'Before eating, clean hands keep germs away.',
    instruction: 'Find what we need to wash and dry our hands.',
    bellaIntro:
      'Before eating, we should wash our hands. What do we need to wash and dry them?',
    bellaComplete: 'Excellent! Remember to wash your hands with soap and water!',
    requiredObjectIds: ['soap', 'towel'],
    hintsByObjectId: {
      soap: 'Look for a bubbly pink bar that helps wash away germs!',
      towel: 'Look for a soft folded cloth we use to dry our hands!',
    },
  },
  {
    id: 'organize_clothes',
    taskNumber: 4,
    title: 'Organize Your Clothes',
    situation: 'Dirty clothes need a tidy spot until wash day.',
    instruction: 'Find where dirty clothes belong.',
    bellaIntro: 'These dirty clothes need to go somewhere. Can you find the laundry basket?',
    bellaComplete: 'Amazing! A laundry basket helps us keep dirty clothes organized!',
    requiredObjectIds: ['laundry_basket'],
    hintsByObjectId: {
      laundry_basket: 'Look for a woven wicker basket holding clothes on the shelf!',
    },
  },
];

export interface HouseObjectCardDef {
  productId: string;
  name: string;
  iconTextureKey: string;
  category: string;
  explanation: string;
}

export const HOUSE_OBJECT_CARDS: Record<string, HouseObjectCardDef> = {
  toothbrush: {
    productId: 'toothbrush',
    name: 'Toothbrush',
    iconTextureKey: 'item_toothbrush',
    category: 'Personal Hygiene',
    explanation: 'A toothbrush helps remove food and plaque from our teeth.',
  },
  toothpaste: {
    productId: 'toothpaste',
    name: 'Toothpaste',
    iconTextureKey: 'item_toothpaste',
    category: 'Personal Hygiene',
    explanation: 'Fluoride toothpaste helps protect our teeth from cavities.',
  },
  broom: {
    productId: 'broom',
    name: 'Broom',
    iconTextureKey: 'item_broom',
    category: 'Household Cleaning',
    explanation: 'A broom helps sweep dust and dirt from the floor.',
  },
  dustpan: {
    productId: 'dustpan',
    name: 'Dustpan',
    iconTextureKey: 'item_dustpan',
    category: 'Household Cleaning',
    explanation: 'A dustpan collects the dirt we sweep from the floor.',
  },
  soap: {
    productId: 'soap',
    name: 'Soap',
    iconTextureKey: 'item_soap',
    category: 'Handwashing',
    explanation: 'Washing our hands with soap and water helps remove germs.',
  },
  towel: {
    productId: 'towel',
    name: 'Towel',
    iconTextureKey: 'item_towel',
    category: 'Handwashing',
    explanation: 'A clean towel helps dry our hands after washing.',
  },
  laundry_basket: {
    productId: 'laundry_basket',
    name: 'Laundry Basket',
    iconTextureKey: 'item_laundry_basket',
    category: 'Organization',
    explanation: 'A laundry basket keeps dirty clothes together until they are washed.',
  },
};

export const HOUSE_REQUIRED_OBJECT_ORDER: string[] = [
  'toothbrush',
  'toothpaste',
  'broom',
  'dustpan',
  'soap',
  'towel',
  'laundry_basket',
];

export const HOUSE_SECTION_LABELS: ShelfSectionLabel[] = [
  { rackIndex: 0, tierIndex: 0, label: 'HYGIENE' },
  { rackIndex: 0, tierIndex: 1, label: 'BATH & CARE' },
  { rackIndex: 0, tierIndex: 2, label: 'CLEANING' },
  { rackIndex: 1, tierIndex: 0, label: 'LAUNDRY' },
  { rackIndex: 1, tierIndex: 1, label: 'LIVING ROOM' },
  { rackIndex: 1, tierIndex: 2, label: 'TOYS' },
];

export const HOUSE_DISPLAY_ITEMS: ShelfItemDef[] = [
  // LEFT RACK (rackIndex: 0)
  // Tier 0: Hygiene (Toothbrush, Toothpaste, Comb distractor)
  {
    instanceId: 'toothbrush_1',
    productId: 'toothbrush',
    name: 'Toothbrush',
    textureKey: 'item_toothbrush',
    rackIndex: 0,
    tierIndex: 0,
    slotXNorm: 142,
    bodyHeightPx: 249,
    texHeight: 256,
    visualScaleMult: 0.96,
    isTarget: true,
  },
  {
    instanceId: 'toothpaste_1',
    productId: 'toothpaste',
    name: 'Toothpaste',
    textureKey: 'item_toothpaste',
    rackIndex: 0,
    tierIndex: 0,
    slotXNorm: 256,
    bodyHeightPx: 247,
    texHeight: 256,
    visualScaleMult: 0.94,
    isTarget: true,
  },
  {
    instanceId: 'comb_1',
    productId: 'comb',
    name: 'Comb',
    textureKey: 'item_comb',
    rackIndex: 0,
    tierIndex: 0,
    slotXNorm: 370,
    bodyHeightPx: 246,
    texHeight: 256,
    visualScaleMult: 0.92,
    isTarget: false,
  },

  // Tier 1: Bath & Care (Soap, Towel)
  {
    instanceId: 'soap_1',
    productId: 'soap',
    name: 'Soap',
    textureKey: 'item_soap',
    rackIndex: 0,
    tierIndex: 1,
    slotXNorm: 174,
    bodyHeightPx: 200,
    texHeight: 256,
    visualScaleMult: 0.84,
    isTarget: true,
  },
  {
    instanceId: 'towel_1',
    productId: 'towel',
    name: 'Towel',
    textureKey: 'item_towel',
    rackIndex: 0,
    tierIndex: 1,
    slotXNorm: 338,
    bodyHeightPx: 186,
    texHeight: 256,
    visualScaleMult: 0.84,
    isTarget: true,
  },

  // Tier 2: Cleaning (Broom, Dustpan)
  {
    instanceId: 'broom_1',
    productId: 'broom',
    name: 'Broom',
    textureKey: 'item_broom',
    rackIndex: 0,
    tierIndex: 2,
    slotXNorm: 174,
    bodyHeightPx: 246,
    texHeight: 256,
    visualScaleMult: 1.0,
    isTarget: true,
  },
  {
    instanceId: 'dustpan_1',
    productId: 'dustpan',
    name: 'Dustpan',
    textureKey: 'item_dustpan',
    rackIndex: 0,
    tierIndex: 2,
    slotXNorm: 338,
    bodyHeightPx: 235,
    texHeight: 256,
    visualScaleMult: 0.92,
    isTarget: true,
  },

  // RIGHT RACK (rackIndex: 1)
  // Tier 0: Laundry (Laundry Basket, Socks distractor)
  {
    instanceId: 'laundry_basket_1',
    productId: 'laundry_basket',
    name: 'Laundry Basket',
    textureKey: 'item_laundry_basket',
    rackIndex: 1,
    tierIndex: 0,
    slotXNorm: 174,
    bodyHeightPx: 217,
    texHeight: 256,
    visualScaleMult: 0.94,
    isTarget: true,
  },
  {
    instanceId: 'socks_1',
    productId: 'socks',
    name: 'Socks',
    textureKey: 'item_socks',
    rackIndex: 1,
    tierIndex: 0,
    slotXNorm: 338,
    bodyHeightPx: 236,
    texHeight: 256,
    visualScaleMult: 0.92,
    isTarget: false,
  },

  // Tier 1: Living Room (Pillow, Book, Cup distractors)
  {
    instanceId: 'pillow_1',
    productId: 'pillow',
    name: 'Pillow',
    textureKey: 'item_pillow',
    rackIndex: 1,
    tierIndex: 1,
    slotXNorm: 142,
    bodyHeightPx: 245,
    texHeight: 256,
    visualScaleMult: 0.92,
    isTarget: false,
  },
  {
    instanceId: 'book_1',
    productId: 'book',
    name: 'Book',
    textureKey: 'item_book',
    rackIndex: 1,
    tierIndex: 1,
    slotXNorm: 256,
    bodyHeightPx: 247,
    texHeight: 256,
    visualScaleMult: 0.94,
    isTarget: false,
  },
  {
    instanceId: 'cup_1',
    productId: 'cup',
    name: 'Cup',
    textureKey: 'item_cup',
    rackIndex: 1,
    tierIndex: 1,
    slotXNorm: 370,
    bodyHeightPx: 191,
    texHeight: 256,
    visualScaleMult: 0.84,
    isTarget: false,
  },

  // Tier 2: Toys (Teddy Bear, Toy Car distractors)
  {
    instanceId: 'teddy_bear_1',
    productId: 'teddy_bear',
    name: 'Teddy Bear',
    textureKey: 'item_teddy_bear',
    rackIndex: 1,
    tierIndex: 2,
    slotXNorm: 174,
    bodyHeightPx: 248,
    texHeight: 256,
    visualScaleMult: 0.96,
    isTarget: false,
  },
  {
    instanceId: 'toy_car_1',
    productId: 'toy_car',
    name: 'Toy Car',
    textureKey: 'item_toy_car',
    rackIndex: 1,
    tierIndex: 2,
    slotXNorm: 338,
    bodyHeightPx: 159,
    texHeight: 256,
    visualScaleMult: 0.78,
    isTarget: false,
  },
];

export const HOUSE_POSITIVE_FEEDBACK = [
  "Great job! That's exactly what we need!",
  'Well done! You found the correct object!',
  "Fantastic! You're learning so much!",
] as const;

export const HOUSE_ITEM_TEXTURES = [
  'item_toothbrush',
  'item_toothpaste',
  'item_broom',
  'item_dustpan',
  'item_soap',
  'item_towel',
  'item_laundry_basket',
  'item_teddy_bear',
  'item_book',
  'item_pillow',
  'item_cup',
  'item_socks',
  'item_toy_car',
  'item_comb',
] as const;
