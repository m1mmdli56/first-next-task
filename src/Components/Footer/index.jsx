import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">MyBrand</h2>
          <p className="text-sm text-gray-400">
            Müasir və professional web həllər təqdim edirik.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Səhifələr</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-cyan-400 transition">
                Ana Səhifə
              </Link>
            </li>
            <li>
              <Link href="/About" className="hover:text-cyan-400 transition">
                Haqqımızda
              </Link>
            </li>
            <li>
              <Link href="/Services" className="hover:text-cyan-400 transition">
                Xidmətlər
              </Link>
            </li>
            <li>
              <Link href="/Contact" className="hover:text-cyan-400 transition">
                Əlaqə
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Xidmətlər</h3>
          <ul className="space-y-2 text-sm">
            <li>Web Development</li>
            <li>UI/UX Design</li>
            <li>SEO</li>
            <li>Consulting</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Əlaqə</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: info@mybrand.com</li>
            <li>Tel: +994 50 000 00 00</li>
            <li>Bakı, Azərbaycan</li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} MyBrand. Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
};

export default Footer;
