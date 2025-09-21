"use client";

export function NewsletterSection() {
  return (
    <section className="py-20 px-6 lg:px-20 bg-gradient-to-r from-red-600 to-pink-500 text-white text-center rounded-3xl">
      <h2 className="text-3xl font-bold mb-4">📩 Stay Updated</h2>
      <p className="mb-6">Get the latest posts and insights delivered straight to your inbox.</p>
      <form className="flex flex-col md:flex-row gap-4 justify-center max-w-lg mx-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="px-4 py-3 rounded-lg text-gray-800 w-full"
        />
        <button className="px-6 py-3 bg-white text-red-600 font-bold rounded-lg hover:bg-gray-100">
          Subscribe
        </button>
      </form>
    </section>
  );
}
