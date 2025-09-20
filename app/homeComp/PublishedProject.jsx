// components/ProjectsSection.js
import Image from 'next/image';

const projects = [
  {
    title: "Portfolio Website",
    image: "/MostakinHaque.jpg",
    description: "Next.js, Tailwind CSS",
    link: "https://your-portfolio.com"
  },
  {
    title: "Task Manager",
    image: "/MostakinHaque.jpg",
    description: "React, Node.js, MongoDB",
    link: "#"
  },
  {
    title: "News Scraper",
    image: "/MostakinHaque.jpg",
    description: "Python, BeautifulSoup",
    link: "#"
  },
  {
    title: "Chat App",
    image: "/MostakinHaque.jpg",
    description: "Socket.io, Express.js",
    link: "#"
  },
  {
    title: "AI Blog Writer",
    image: "/MostakinHaque.jpg",
    description: "OpenAI API, Next.js",
    link: "#"
  },
  {
    title: "Design System",
    image: "/MostakinHaque.jpg",
    description: "Figma, Tailwind",
    link: "#"
  },
];

export default function ProjectsSection() {
  return (
    <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-semibold mb-10">Published Projects</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {projects.map((project, idx) => (
            <div key={idx} className="text-center">
              <div className="aspect-[2/3] bg-gray-100 relative overflow-hidden rounded-md shadow-sm">
                <Image
                  src={project.image}
                  alt={project.title}
                  layout="fill"
                  objectFit="cover"
                  className="hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="mt-3 text-sm font-medium">{project.title}</h3>
              <p className="text-xs text-gray-500">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
