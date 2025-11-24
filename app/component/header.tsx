import Link from "next/link";

const RootHeader = () => {
  return (
    <header className="w-full bg-gradient-to-r from-blue-100 to-blue-200 shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-6 md:p-8">
        {/* Logo / Name linking to homepage */}
        <Link href="/" className="text-2xl font-bold text-blue-700 hover:text-blue-900 transition">
          Dave Plana
        </Link>

        {/* Navigation */}
        <nav className="flex gap-4">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg hover:bg-blue-300 hover:text-white transition"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="px-4 py-2 rounded-lg hover:bg-blue-300 hover:text-white transition"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-lg hover:bg-blue-300 hover:text-white transition"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default RootHeader;
