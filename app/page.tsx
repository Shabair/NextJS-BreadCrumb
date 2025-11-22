export default function HomePage() {

  return (
      <section className="text-center py-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to MyWebsite
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          A clean and modern Next.js homepage with a top menu, breadcrumb system, and footer.
        </p>

        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>
  );
}
