// Import product images
import Product1Black from '@/assets/images/products/product_1/product_1-black.png';
import Product1Grey from '@/assets/images/products/product_1/product_1-gray.png';
import Product1Main from '@/assets/images/products/product_1/product_1-main.png';
import Product1White from '@/assets/images/products/product_1/product_1-white.png';
import Product2Black from '@/assets/images/products/product_2/product_2-black.png';
import Product2Main from '@/assets/images/products/product_2/product_2-main.png';
import Product2White from '@/assets/images/products/product_2/product_2-white.png';
import Product3Black from '@/assets/images/products/product_3/product_3-black.png';
import Product3Main from '@/assets/images/products/product_3/product_3-main.png';
import Product3White from '@/assets/images/products/product_3/product_3-white.png';
import Product4Main from '@/assets/images/products/product_4/product_4.png';
import Product5Black from '@/assets/images/products/product_5/product_5-black.png';
import Product5Main from '@/assets/images/products/product_5/product_5-main.png';
import Product5White from '@/assets/images/products/product_5/product_5-white.png';

export interface ProductColor {
  id: string;
  label: string;
  image: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  savePercent: number;
  originalPrice: number;
  salePrice: number;
  colors: ProductColor[];
  defaultColorId: string;
  mainImage: string;
}

export const cameraProducts: Product[] = [
  {
    id: 'cam-v4',
    title: 'Wyze Cam v4',
    description: 'Our smartest, highest-quality indoor/outdoor cam yet.',
    savePercent: 22,
    originalPrice: 35.98,
    salePrice: 27.98,
    mainImage: Product1Main,
    colors: [
      { id: 'white', label: 'White', image: Product1White },
      { id: 'grey', label: 'Grey', image: Product1Grey },
      { id: 'black', label: 'Black', image: Product1Black },
    ],
    defaultColorId: 'white',
  },
  {
    id: 'cam-pan-v3',
    title: 'Wyze Cam Pan v3',
    description: 'Track motion and patrol your room with 360° pan and 180° tilt.',
    savePercent: 12,
    originalPrice: 39.98,
    salePrice: 34.98,
    mainImage: Product2Main,
    colors: [
      { id: 'white', label: 'White', image: Product2White },
      { id: 'black', label: 'Black', image: Product2Black },
    ],
    defaultColorId: 'white',
  },
  {
    id: 'cam-floodlight-v2',
    title: 'Wyze Cam Floodlight v2',
    description: 'Motion-activated LED lights and a loud siren on a 1080p HD cam.',
    savePercent: 22,
    originalPrice: 89.98,
    salePrice: 69.98,
    mainImage: Product3Main,
    colors: [
      { id: 'white', label: 'White', image: Product3White },
      { id: 'black', label: 'Black', image: Product3Black },
    ],
    defaultColorId: 'white',
  },
  {
    id: 'duo-cam-doorbell',
    title: 'Wyze Duo Cam Doorbell',
    description: 'See packages and visitors with two HD cameras.',
    savePercent: 0,
    originalPrice: 69.98,
    salePrice: 69.98,
    mainImage: Product4Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'battery-cam-pro',
    title: 'Wyze Battery Cam Pro',
    description: '100% battery-powered security with 2K HDR video.',
    savePercent: 0,
    originalPrice: 89.98,
    salePrice: 89.98,
    mainImage: Product5Main,
    colors: [
      { id: 'white', label: 'White', image: Product5White },
      { id: 'black', label: 'Black', image: Product5Black },
    ],
    defaultColorId: 'white',
  },
];

export const planProducts: Product[] = [
  {
    id: 'plan-cam-plus',
    title: 'Cam Plus',
    description: 'Complete protection with AI-powered person detection and unlimited cloud storage.',
    savePercent: 17,
    originalPrice: 2.99,
    salePrice: 2.49,
    mainImage: Product1Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'plan-cam-plus-unlimited',
    title: 'Cam Plus Unlimited',
    description: 'All Cam Plus features for unlimited cameras at one low price.',
    savePercent: 25,
    originalPrice: 19.99,
    salePrice: 14.99,
    mainImage: Product2Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'plan-home-monitoring',
    title: 'Home Monitoring',
    description: 'Professional 24/7 monitoring with emergency dispatch services.',
    savePercent: 20,
    originalPrice: 49.99,
    salePrice: 39.99,
    mainImage: Product3Main,
    colors: [],
    defaultColorId: '',
  },
];

export const sensorProducts: Product[] = [
  {
    id: 'sense-hub-v2',
    title: 'Wyze Sense Hub v2',
    description: 'The central brain that connects all your sensors to your Wyze cameras.',
    savePercent: 0,
    originalPrice: 24.98,
    salePrice: 24.98,
    mainImage: Product1Main,
    colors: [
      { id: 'white', label: 'White', image: Product1White },
    ],
    defaultColorId: 'white',
  },
  {
    id: 'motion-sensor',
    title: 'Wyze Motion Sensor',
    description: 'Detect motion and trigger alerts or automation routines.',
    savePercent: 20,
    originalPrice: 9.98,
    salePrice: 7.98,
    mainImage: Product2Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'entry-sensor',
    title: 'Wyze Entry Sensor',
    description: 'Alerts you when doors or windows are opened.',
    savePercent: 20,
    originalPrice: 9.98,
    salePrice: 7.98,
    mainImage: Product3Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'motion-sensor-pack',
    title: 'Wyze Motion Sensor (2-Pack)',
    description: 'Cover more areas with two motion sensors at a discounted price.',
    savePercent: 25,
    originalPrice: 19.96,
    salePrice: 14.96,
    mainImage: Product4Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'entry-sensor-pack',
    title: 'Wyze Entry Sensor (2-Pack)',
    description: 'Secure multiple entry points with two entry sensors.',
    savePercent: 25,
    originalPrice: 19.96,
    salePrice: 14.96,
    mainImage: Product5Main,
    colors: [],
    defaultColorId: '',
  },
];

export const accessoryProducts: Product[] = [
  {
    id: 'microsd-32gb',
    title: 'Wyze 32GB MicroSD Card',
    description: 'Record locally with up to 32GB of storage for continuous recording.',
    savePercent: 25,
    originalPrice: 11.98,
    salePrice: 8.98,
    mainImage: Product1Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'microsd-64gb',
    title: 'Wyze 64GB MicroSD Card',
    description: 'Double the storage capacity for extended local recording.',
    savePercent: 22,
    originalPrice: 19.98,
    salePrice: 15.58,
    mainImage: Product2Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'microsd-128gb',
    title: 'Wyze 128GB MicroSD Card',
    description: 'Maximum storage for weeks of continuous local recording.',
    savePercent: 20,
    originalPrice: 29.98,
    salePrice: 23.98,
    mainImage: Product3Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'outdoor-power',
    title: 'Wyze Outdoor Power Adapter',
    description: 'Weather-resistant power supply for outdoor cameras.',
    savePercent: 0,
    originalPrice: 19.98,
    salePrice: 19.98,
    mainImage: Product4Main,
    colors: [],
    defaultColorId: '',
  },
  {
    id: 'wall-mount',
    title: 'Wyze Wall Mount',
    description: 'Adjustable wall mount for optimal camera positioning.',
    savePercent: 15,
    originalPrice: 9.98,
    salePrice: 8.48,
    mainImage: Product5Main,
    colors: [],
    defaultColorId: '',
  },
];

export const bundleProducts = {
  cameras: cameraProducts,
  plans: planProducts,
  sensors: sensorProducts,
  accessories: accessoryProducts,
};
