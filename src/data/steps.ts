import type { ComponentType } from 'react';

import { CameraIcon } from '@/components/icons';
import { ShieldIcon } from '@/components/icons';
import { SensorIcon } from '@/components/icons';
import { ExtraIcon } from '@/components/icons';

import { bundleProducts } from './products';

export interface BundleStep {
  id: number;
  title: string;
  icon: ComponentType;
  key: string;
  nextLabel: string;
  products: typeof bundleProducts.cameras;
}

export const bundleSteps: BundleStep[] = [
  {
    id: 1,
    title: 'Choose your cameras',
    icon: CameraIcon,
    key: 'cameras',
    nextLabel: 'Next: Choose your plan',
    products: bundleProducts.cameras,
  },
  {
    id: 2,
    title: 'Choose your plan',
    icon: ShieldIcon,
    key: 'plans',
    nextLabel: 'Next: Choose your sensors',
    products: bundleProducts.plans,
  },
  {
    id: 3,
    title: 'Choose your sensors',
    icon: SensorIcon,
    key: 'sensors',
    nextLabel: 'Next: Add extra protection',
    products: bundleProducts.sensors,
  },
  {
    id: 4,
    title: 'Add extra protection',
    icon: ExtraIcon,
    key: 'accessories',
    nextLabel: 'Review your system',
    products: bundleProducts.accessories,
  },
];
