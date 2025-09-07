export interface Comment {
  id: number;
  articleSlug: string;
  author: string;
  date: string;
  text: string;
}

export const comments: Comment[] = [
  {
    id: 1,
    articleSlug: 'introduction-to-ai',
    author: 'کاربر ۱',
    date: '۲۰۲۴-۰۹-۰۷',
    text: 'مقاله بسیار خوبی بود، ممنون! خیلی چیزها یاد گرفتم.',
  },
  {
    id: 2,
    articleSlug: 'introduction-to-ai',
    author: 'دانشجو',
    date: '۲۰۲۴-۰۹-۰۷',
    text: 'آیا می‌توانید منابع بیشتری برای مطالعه معرفی کنید؟',
  },
  {
    id: 3,
    articleSlug: 'latest-cpu-review',
    author: 'گیمر حرفه‌ای',
    date: '۲۰۲۴-۰۹-۰۶',
    text: 'بررسی جامعی بود. منتظر تست‌های گیمینگ بیشتری هستم.',
  },
];
