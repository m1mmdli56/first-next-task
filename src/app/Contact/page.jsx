import React from "react";
import Link from "next/link";

const Contact = () => {
  return (
    <main className="bg-gray-100 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-6">
        {/* Başlıq */}
        <h1 className="text-4xl font-bold text-center mb-12">Əlaqə</h1>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Kontakt Məlumatları */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2 text-cyan-500">
                Email
              </h2>
              <p className="text-gray-700">info@mybrand.com</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-cyan-500">
                Telefon
              </h2>
              <p className="text-gray-700">+994 50 000 00 00</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-cyan-500">
                Ünvan
              </h2>
              <p className="text-gray-700">Bakı, Azərbaycan</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-2 text-cyan-500">
                Sosial Media
              </h2>
              <div className="flex gap-4 text-gray-700">
                <Link href="#" className="hover:text-cyan-400 transition">
                  Facebook
                </Link>
                <Link href="#" className="hover:text-cyan-400 transition">
                  Instagram
                </Link>
                <Link href="#" className="hover:text-cyan-400 transition">
                  LinkedIn
                </Link>
              </div>
            </div>
          </div>

          {/* Əlaqə Formu */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Adınız</label>
                <input
                  type="text"
                  placeholder="Adınızı daxil edin"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="Emailinizi daxil edin"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Mesajınız</label>
                <textarea
                  placeholder="Mesajınızı yazın..."
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  rows={5}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition"
              >
                Göndər
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
