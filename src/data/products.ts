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
