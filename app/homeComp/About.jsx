// components/AboutSection.js
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section className="bg-white py-12 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* LEFT COLUMN */}
        <div>
          {/* Author Image */}
          <div className="mb-6">
            <Image
              src="/MostakinHaque.jpg" // Replace with actual image path
              alt="Author"
              width={600}
              height={400}
              className="rounded-md object-cover w-full"
            />
          </div>

          {/* About the Author */}
          <div>
            <h2 className="text-3xl font-semibold mb-4">About The Author</h2>
            <p className="text-gray-700 mb-4">
              Proin gravida nibh vel velit auctor aliquet. Aenean sollicitudin, lorem quis bibendum
              auctor, nisi elit consequat ipsum, nec sagittis sem nibh id elit.
            </p>
            <p className="text-gray-700">
              De Cras placerat scelerisque dui id luctus. Sed aliquet ex non odio porta posuere.
              Maecenas vel magna justo. Nullam ac urna eu felis dapibus condimentum sit amet a augue.
              Sed non neque elit. Sed ut imperdiet nisi. Nulla in urna eu felis dapibus condimentum.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Education */}
          <div>
            <h3 className="text-xl font-bold mb-3">Formal Education</h3>
            <ul className="text-gray-700 space-y-4 text-sm">
              <li>
                <strong>Northwestern University</strong><br />
                1985 - 1991 – Graduation with best writer award
              </li>
              <li>
                <strong>Columbia University</strong><br />
                1990 - 1994 – Graduation with well-written author rating
              </li>
            </ul>
          </div>

          {/* Awards */}
          <div>
            <h3 className="text-xl font-bold mb-3">Awards and Recognitions</h3>
            <ul className="text-gray-700 space-y-2 text-sm">
              <li>1999 – Best New Writer Award</li>
              <li>2001 – Best New Novel</li>
              <li>2006 – Best New Writer Award</li>
              <li>2007 – Best New Novel</li>
              <li>2011 – Best New Writer Award</li>
              <li>2012 – Best New Novel</li>
              <li>2015 – Best New Writer Award</li>
              <li>2017 – Best New Novel</li>
            </ul>
          </div>
         
        </div>
      </div>
    </section>
  );
}
