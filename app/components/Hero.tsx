import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <p className="text-purple-700 font-semibold mb-4">
            Hi, I'm Priya 👋
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-zinc-900">
            Building thoughtful
            <br />
            products that solve
            <br />
            <span className="text-purple-700">
              real problems.
            </span>
          </h1>

          <p className="mt-8 text-lg leading-8 text-zinc-600 max-w-xl">
            Aspiring Associate Product Manager with a background
            in engineering, enterprise systems, and project
            execution. Passionate about building user-centric
            digital products.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-7 py-4 rounded-2xl bg-purple-700 text-white font-medium hover:bg-purple-800 transition"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="px-7 py-4 rounded-2xl border border-zinc-300 text-zinc-800 font-medium hover:border-purple-700 hover:text-purple-700 transition"
            >
              Let’s Connect
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="relative flex justify-center">
          
          {/* Background Blob */}
          <div className="absolute w-[500px] h-[500px] bg-purple-100 rounded-full blur-3xl opacity-50" />

          {/* Profile Card */}
          <div className="relative bg-white border border-zinc-200 rounded-3xl p-6 shadow-xl">
            
            <Image
              src="/dp.jpeg"
              alt="Priya"
              width={380}
              height={450}
              className="rounded-2xl object-cover"
            />

            {/* Floating Cards */}
            <div className="absolute -left-12 top-10 bg-white border border-zinc-200 shadow-lg rounded-2xl p-4 w-48">
              <p className="text-sm font-semibold text-purple-700">
                Product Mindset
              </p>

              <ul className="mt-2 text-sm text-zinc-600 space-y-1">
                <li>User-first thinking</li>
                <li>Problem solving</li>
                <li>Execution focused</li>
              </ul>
            </div>

            <div className="absolute -right-12 bottom-10 bg-white border border-zinc-200 shadow-lg rounded-2xl p-4 w-48">
              <p className="text-sm font-semibold text-purple-700">
                Focus Areas
              </p>

              <ul className="mt-2 text-sm text-zinc-600 space-y-1">
                <li>Product Strategy</li>
                <li>User Research</li>
                <li>Data-driven decisions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}