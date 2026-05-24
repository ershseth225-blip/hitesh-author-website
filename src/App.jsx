export default function HiteshAuthorWebsite() {
  const books = [
    {
      title: 'The Art of Letting Go',
      desc: 'A heartfelt collection exploring emotions, healing, and growth.',
      image:
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'The Story of Two Friends',
      desc: 'A journey through friendship, memories, and changing seasons of life.',
      image:
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Moments We Shared: Echoes of Us',
      desc: 'An upcoming poetry collection filled with emotions, adolescence, and reflection.',
      image:
        'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-black to-[#111111] opacity-90" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full" />

      <div className="relative z-10 px-6 md:px-14 py-10">
        {/* Navbar */}
        <nav className="flex justify-between items-center mb-20">
          <h1 className="text-2xl md:text-3xl font-bold tracking-[0.2em] uppercase">
            Hitesh Koul
          </h1>

          <div className="hidden md:flex gap-8 text-sm tracking-widest uppercase text-gray-300">
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#books" className="hover:text-white transition">
              Books
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </nav>

        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-14 items-center min-h-[80vh]">
          <div>
            <p className="uppercase tracking-[0.4em] text-gray-400 text-sm mb-4">
              Author • Poet • Creator
            </p>

            <h2 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Turning
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                {' '}
                emotions
              </span>
              <br />
              into words.
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-8">
              Welcome to my personal space on the internet — a place where poetry,
              stories, emotions, and creativity come alive. Explore my books,
              reflections, and writing journey.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-7 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition">
                Explore Books
              </button>

              <button className="px-7 py-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white/10 transition">
                Read My Journey
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/20 blur-3xl rounded-full" />

            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop"
              alt="Author"
              className="relative rounded-[2rem] shadow-2xl object-cover h-[500px] w-full max-w-md border border-white/10"
            />
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="mt-28 bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-12 backdrop-blur-xl"
        >
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-4">
                About Me
              </p>

              <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                A young writer capturing raw human emotions.
              </h3>
            </div>

            <div>
              <p className="text-gray-300 leading-relaxed text-lg">
                I’m Hitesh Koul, a student, author, and creative soul passionate
                about storytelling. Through poems and reflections, I try to turn
                ordinary moments into meaningful experiences that resonate with
                readers around the world.
              </p>
            </div>
          </div>
        </section>

        {/* Books */}
        <section id="books" className="mt-32">
          <div className="flex items-center justify-between mb-12">
            <div>
              <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-3">
                Featured Works
              </p>
              <h3 className="text-4xl md:text-5xl font-bold">
                My Published & Upcoming Books
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {books.map((book, index) => (
              <div
                key={index}
                className="group rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition duration-300"
              >
                <div className="overflow-hidden">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="h-80 w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h4 className="text-2xl font-semibold mb-3">{book.title}</h4>

                  <p className="text-gray-400 leading-relaxed mb-6">
                    {book.desc}
                  </p>

                  <button className="w-full py-3 rounded-xl bg-white text-black font-medium hover:opacity-90 transition">
                    View Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quote Section */}
        <section className="mt-32 text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-white/5 to-white/10 border border-white/10 rounded-[2rem] p-10 md:p-16 backdrop-blur-xl">
            <p className="text-3xl md:text-5xl leading-relaxed font-light italic text-gray-200">
              “Some stories are not written to be understood.
              <br />
              They are written to be felt.”
            </p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="mt-32 mb-10 bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-14"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] text-gray-400 text-sm mb-4">
                Contact
              </p>

              <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Let’s connect through words.
              </h3>

              <p className="text-gray-300 leading-relaxed text-lg">
                Whether you’re a reader, publisher, or someone who simply loves
                poetry — feel free to reach out and become part of this journey.
              </p>
            </div>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <textarea
                placeholder="Your Message"
                rows="5"
                className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
              />

              <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 font-semibold text-lg hover:opacity-90 transition">
                Send Message
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
