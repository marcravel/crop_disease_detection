/**
 * Samples for the ILLUSTRATIVE demo section. Nothing here comes from the model.
 *
 * - Disease names, symptoms and prevention text are taken from the app's own
 *   advice file (backend/app/services/disease_db.py). Chemical products are
 *   deliberately left out, as in the app.
 * - `sampleConfidence` values are hand-written examples to show how the
 *   interface displays confidence. They are NOT model outputs and NOT accuracy
 *   figures, and the page says so next to every value.
 * - `image` is optional: put a real, licensed leaf photo in /public/samples/
 *   and set e.g. image: '/samples/potato-late-blight.webp' to replace the
 *   drawn illustration.
 */

export type LeafPattern = 'late-blight' | 'early-blight' | 'leaf-mold' | 'healthy';

export interface DemoSample {
  id: string;
  crop: string;
  label: string; // short tab label
  diagnosis: string;
  healthy: boolean;
  pattern: LeafPattern;
  image?: string;
  imageAlt: string;
  sampleConfidence: number; // illustrative only
  summary: string;
  lookFor: string[];
  nextSteps: string[];
}

export const samples: DemoSample[] = [
  {
    id: 'potato-late-blight',
    crop: 'Potato',
    label: 'Sample A',
    diagnosis: 'Late blight',
    healthy: false,
    pattern: 'late-blight',
    imageAlt: 'Drawing of a leaf with dark, irregular patches along its edges',
    sampleConfidence: 91,
    summary:
      'A destructive disease caused by Phytophthora infestans. In humid conditions it can spread through a field within days.',
    lookFor: [
      'Irregular, water-soaked dark spots on leaf tips and edges',
      'White mold on the underside of leaves in humid weather',
    ],
    nextSteps: [
      'Remove and destroy affected plant parts',
      'Keep leaves dry: prefer drip irrigation',
      'Consider resistant varieties for the next season',
    ],
  },
  {
    id: 'potato-early-blight',
    crop: 'Potato',
    label: 'Sample B',
    diagnosis: 'Early blight',
    healthy: false,
    pattern: 'early-blight',
    imageAlt: 'Drawing of a leaf with round brown spots with rings and a yellow halo',
    sampleConfidence: 84,
    summary:
      'A fungal disease caused by Alternaria solani, with brown spots in a target pattern on older leaves.',
    lookFor: [
      'Dark brown spots with concentric rings',
      'A yellow halo around the spots',
      'Leaves drying from the bottom of the plant upwards',
    ],
    nextSteps: [
      'Avoid too much nitrogen fertilizer',
      'Clear plant debris after harvest',
      'Rotate crops for at least three years',
    ],
  },
  {
    id: 'tomato-leaf-mold',
    crop: 'Greenhouse tomato',
    label: 'Sample C',
    diagnosis: 'Leaf mold',
    healthy: false,
    pattern: 'leaf-mold',
    imageAlt: 'Drawing of a leaf with pale yellow patches on its upper surface',
    sampleConfidence: 88,
    summary:
      'Caused by the fungus Passalora fulva, mainly in greenhouses with high humidity.',
    lookFor: [
      'Pale green or yellow spots on the upper leaf surface',
      'Velvety olive-green to brown mold on the underside',
    ],
    nextSteps: [
      'Bring greenhouse humidity below 85%',
      'Run ventilation fans',
      'Reduce plant density',
    ],
  },
  {
    id: 'tomato-healthy',
    crop: 'Greenhouse tomato',
    label: 'Sample D',
    diagnosis: 'No disease found',
    healthy: true,
    pattern: 'healthy',
    imageAlt: 'Drawing of a clean, evenly green leaf',
    sampleConfidence: 95,
    summary: 'The leaf looks bright green and well formed, with no visible signs of disease.',
    lookFor: ['No spots, mold or curling visible on this leaf'],
    nextSteps: [
      'Keep regular watering and balanced fertilizing',
      'Keep checking plants regularly',
    ],
  },
];
