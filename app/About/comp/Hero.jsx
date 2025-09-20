// app/about/page.tsx
export default function AboutPage() {
  return (
    <section className="relative h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/Hero.png" // Replace with your image name
          alt="About Background"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6 sm:px-10 md:px-20">
        <div className="max-w-3xl w-full text-white">
          <h1 className="text-4xl gap-3 flex justify-center  sm:text-5xl font-bold leading-tight">
            You Name It, <span className="text-red-500"> I Build It</span> 
          </h1>
          <p className="mt-4  flex justify-center text-lg sm:text-xl text-gray-200">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda deserunt est alias neque voluptates sed  inventore minima at quisquam? Lorem ipsum dolor sit amet.
          </p>
        </div>
      </div>
    </section>
  );
}
