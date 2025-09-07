export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'گجت هوشمند X',
    price: 20000,
    description: 'یک گجت هوشمند چندکاره با قابلیت‌های فراوان برای زندگی مدرن شما.',
    imageUrl: 'https://placehold.co/600x400/1a202c/ffffff?text=Smart+Gadget+X',
  },
  {
    id: 2,
    name: 'لپتاپ مدل Pro',
    price: 50000,
    description: 'لپتاپ قدرتمند با آخرین نسل پردازنده و کارت گرافیک برای کارهای حرفه‌ای.',
    imageUrl: 'https://placehold.co/600x400/1a202c/ffffff?text=Laptop+Pro',
  },
  {
    id: 3,
    name: 'هدست واقعیت مجازی',
    price: 35000,
    description: 'با این هدست VR پیشرفته، وارد دنیاهای جدید و هیجان‌انگیز شوید.',
    imageUrl: 'https://placehold.co/600x400/1a202c/ffffff?text=VR+Headset',
  },
  {
    id: 4,
    name: 'دوربین دیجیتال 8K',
    price: 75000,
    description: 'با کیفیت خیره‌کننده 8K، لحظات خود را با جزئیات بی‌نظیر ثبت کنید.',
    imageUrl: 'https://placehold.co/600x400/1a202c/ffffff?text=8K+Camera',
  },
  {
    id: 5,
    name: 'ساعت هوشمند FitLife',
    price: 15000,
    description: 'همراهی ایده‌آل برای فعالیت‌های ورزشی و پایش سلامتی شما.',
    imageUrl: 'https://placehold.co/600x400/1a202c/ffffff?text=Smartwatch',
  },
  {
    id: 6,
    name: 'درون (پهپاد) 4K',
    price: 45000,
    description: 'تصاویر هوایی شگفت‌انگیز با پایداری و کیفیت تصویر بی‌رقیب.',
    imageUrl: 'https://placehold.co/600x400/1a202c/ffffff?text=4K+Drone',
  },
];
