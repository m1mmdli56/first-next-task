import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <main className="bg-gray-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Başlıq */}
        <h1 className="text-4xl font-bold text-center mb-12">Haqqımızda</h1>

        {/* Haqqımızda Bölməsi */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-cyan-500">
              Biz Kimik
            </h2>
            <p className="text-gray-700 mb-4">
              Biz müasir və professional web həllər təqdim edən bir komandayıq.
              Məqsədimiz müştərilərimizin biznesini digital dünyada inkişaf
              etdirməkdir.
            </p>
            <p className="text-gray-700">
              Təcrübəli developer və dizaynerlərimizlə sürətli,
              optimallaşdırılmış və estetik veb saytlar hazırlayırıq. Bizim üçün
              hər layihə özəl və prioritetdir.
            </p>
          </div>

          <div className="relative w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
            {/* replace /next.svg with your own image in the public folder */}
            <Image
              src="/next.svg"
              alt="Haqqımızda"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Missiya & Dəyərlər */}
        <section className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-cyan-500">
              Missiyamız
            </h3>
            <p className="text-gray-600">
              Müştərilərimizə innovativ, effektiv və estetik web həllər təqdim
              etmək.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-cyan-500">
              Dəyərlərimiz
            </h3>
            <p className="text-gray-600">
              Keyfiyyət, şəffaflıq və müştəri məmnuniyyəti əsas dəyərlərimizdir.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2 text-cyan-500">
              Gələcək
            </h3>
            <p className="text-gray-600">
              Texnologiya ilə ayaqlaşaraq, hər zaman yenilikçi həllər təqdim
              etmək.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default About;
