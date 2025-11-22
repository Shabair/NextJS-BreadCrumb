"use client";

import { useRouter, usePathname } from "next/navigation";

export default function GoBackButton({ fallback = "/" }) {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";

  function handleBack() {
    if (isHome) return; // disable on home
    if (window.history.length > 1) router.back();
    else router.push(fallback);
  }

  return (
    <button
      onClick={handleBack}
      disabled={isHome}
      className={`text-sm ${
        isHome ? "text-gray-400" : "text-blue-600 hover:underline"
      }`}
    >
      ← Go Back
    </button>
  );
}
