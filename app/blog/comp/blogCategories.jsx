"use client";

const categories = ["Web Dev", "Mobile Apps", "UI/UX", "SaaS", "Business"];

export function BlogCategories() {
  return (
    <section className="py-12 px-6 lg:px-20 bg-white text-center">
      <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
      <div className="flex flex-wrap gap-4 justify-center">
        {categories.map((c, i) => (
          <button
            key={i}
            className="px-5 py-2 bg-gray-100 hover:bg-red-600 hover:text-white rounded-full transition"
          >
            {c}
          </button>
        ))}
      </div>
    </section>
  );
}
