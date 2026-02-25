import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "Ana Səhifə" },
  { href: "/About", label: "Haqqımızda" },
  { href: "/Services", label: "Xidmətlər" },
  { href: "/Contact", label: "Əlaqə" },
];

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-cyan-400">
          MyBrand
        </Link>

        {/* mobile toggle */}
        <input id="menu-toggle" type="checkbox" className="peer hidden" />
        <label
          htmlFor="menu-toggle"
          className="md:hidden cursor-pointer text-3xl"
        >
          ☰
        </label>

        {/* navigation links */}
        <div
          className="absolute top-16 left-0 w-full bg-gray-900
            md:static md:w-auto md:bg-transparent
            hidden peer-checked:flex md:flex
            flex-col md:flex-row gap-6 md:gap-8
            px-6 md:px-0 py-6 md:py-0"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-cyan-400 transition"
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/Login"
            className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg transition"
          >
            Daxil ol
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
