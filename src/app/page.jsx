import React from "react";
import Link from "next/link";

const Page = () => {
  return (
    <main className="bg-gray-100">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Müasir və Professional
            <span className="text-cyan-400"> Web Həllər</span>
          </h1>

          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Biz biznesiniz üçün sürətli, təhlükəsiz və optimallaşdırılmış veb
            saytlar hazırlayırıq.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              href="/Services"
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg transition"
            >
              Xidmətlərimiz
            </Link>

            <Link
              href="/Contact"
              className="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black transition"
            >
              Əlaqə
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Xidmətlərimiz
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4 text-cyan-500">
                Web Development
              </h3>
              <p className="text-gray-600">
                Sürətli və SEO optimallaşdırılmış saytlar hazırlayırıq.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4 text-cyan-500">
                UI/UX Dizayn
              </h3>
              <p className="text-gray-600">
                İstifadəçi dostu və modern interfeyslər dizayn edirik.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-4 text-cyan-500">
                SEO & Performans
              </h3>
              <p className="text-gray-600">
                Google üçün optimallaşdırılmış sürətli sistemlər.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cyan-500 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-6">
            Layihənizi bizimlə başlayın 🚀
          </h2>

          <Link
            href="/Contact"
            className="bg-white text-cyan-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            İndi Əlaqə Saxla
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Page;
