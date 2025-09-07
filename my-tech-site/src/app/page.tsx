import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="container mx-auto px-4">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-5xl font-extrabold text-white mb-4">
          به دنیای فناوری خوش آمدید
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          جدیدترین مقالات، اخبار و محصولات دنیای تکنولوژی در دسترس شماست
        </p>
        <a
          href="#featured-articles"
          className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors"
        >
          شروع به خواندن
        </a>
      </section>

      {/* Featured Articles Section */}
      <section id="featured-articles" className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8">آخرین مقالات</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder Article 1 */}
          <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">مقدمه‌ای بر هوش مصنوعی</h3>
              <p className="text-gray-400 mb-4">
                در این مقاله با مفاهیم اولیه هوش مصنوعی و کاربردهای آن آشنا می‌شوید.
              </p>
              <a href="#" className="text-blue-400 hover:underline">ادامه مطلب...</a>
            </div>
          </div>
          {/* Placeholder Article 2 */}
          <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">بررسی جدیدترین پردازنده‌ها</h3>
              <p className="text-gray-400 mb-4">
                نگاهی عمیق به عملکرد و ویژگی‌های پردازنده‌های نسل جدید.
              </p>
              <a href="#" className="text-blue-400 hover:underline">ادامه مطلب...</a>
            </div>
          </div>
          {/* Placeholder Article 3 */}
          <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">آینده اینترنت اشیاء (IoT)</h3>
              <p className="text-gray-400 mb-4">
                اینترنت اشیاء چگونه زندگی ما را در سال‌های آینده متحول خواهد کرد؟
              </p>
              <a href="#" className="text-blue-400 hover:underline">ادامه مطلب...</a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8">محصولات ویژه</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Placeholder Product 1 */}
          <div className="bg-gray-800 rounded-lg p-4 text-center shadow-lg">
            <h3 className="text-lg font-bold">گجت هوشمند X</h3>
            <p className="text-gray-400 mt-2">۲۰,۰۰۰ تومان</p>
          </div>
          {/* Placeholder Product 2 */}
          <div className="bg-gray-800 rounded-lg p-4 text-center shadow-lg">
            <h3 className="text-lg font-bold">لپتاپ مدل Pro</h3>
            <p className="text-gray-400 mt-2">۵۰,۰۰۰ تومان</p>
          </div>
          {/* Placeholder Product 3 */}
          <div className="bg-gray-800 rounded-lg p-4 text-center shadow-lg">
            <h3 className="text-lg font-bold">هدست واقعیت مجازی</h3>
            <p className="text-gray-400 mt-2">۳۵,۰۰۰ تومان</p>
          </div>
          {/* Placeholder Product 4 */}
           <div className="bg-gray-800 rounded-lg p-4 text-center shadow-lg">
            <h3 className="text-lg font-bold">دوربین دیجیتال 8K</h3>
            <p className="text-gray-400 mt-2">۷۵,۰۰۰ تومان</p>
          </div>
        </div>
      </section>
    </div>
  );
}
