import React from "react";
import Link from "next/link";

const Services = () => {
  const services = [
    {
      title: "Web Development",
      description: "Sürətli və SEO optimallaşdırılmış saytlar hazırlayırıq.",
    },
    {
      title: "UI/UX Dizayn",
      description: "İstifadəçi dostu və modern interfeyslər dizayn edirik.",
    },
    {
      title: "SEO & Performans",
      description: "Google üçün optimallaşdırılmış sürətli sistemlər.",
    },
    {
      title: "Consulting",
      description: "Biznesiniz üçün texniki və strateji məsləhətlər veririk.",
    },
    {
      title: "E-ticarət həlləri",
      description: "Müasir və təhlükəsiz online mağaza platformaları qururuq.",
    },
    {
      title: "Hosting & DevOps",
      description:
        "Saytınız üçün sürətli, təhlükəsiz və optimallaşdırılmış hosting təmin edirik.",
    },
  ];
  return (
    <main className="bg-gray-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Başlıq */}
        <h1 className="text-4xl font-bold text-center mb-12">Xidmətlərimiz</h1>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
            >
              <h2 className="text-xl font-semibold mb-3 text-cyan-500">
                {service.title}
              </h2>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold mb-4">
            Layihənizi bizimlə başlayın 🚀
          </h2>
          <Link
            href="/contact"
            className="bg-cyan-500 text-white px-8 py-3 rounded-lg hover:bg-cyan-600 transition"
          >
            Əlaqə
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Services;
