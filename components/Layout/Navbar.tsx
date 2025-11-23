import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">MyWebsite</h1>

        <ul className="flex gap-6 text-gray-700">
          <li>
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about-us" className="hover:text-blue-600">
              About
            </Link>
          </li>
          <li>
            <Link href="/about-us/location" className="hover:text-blue-600">
              Location
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
