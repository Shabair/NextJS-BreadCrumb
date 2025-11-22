"use client";

import Link from "next/link";

interface BreadcrumbProps {
  items: { label: string; href: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {

  return (
    <nav className="text-sm text-gray-600 mb-6">
      <ol className="flex items-center space-x-2">
        <li>
          <Link href="/" className="hover:underline text-gray-800">
            Home
          </Link>
        </li>

        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <span className="mx-2">/</span>
            <Link
              href={item.href}
              className={`hover:underline ${
                index === items.length - 1 ? "text-blue-600 font-semibold" : ""
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
