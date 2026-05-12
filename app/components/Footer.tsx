export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-white py-24"
    >
      <div className="max-w-4xl mx-auto px-6 text-center">

        <p className="text-purple-700 font-semibold mb-4">
          Let’s Connect
        </p>

        <h2 className="text-5xl font-bold text-zinc-900 leading-tight">
          Interested in building
          <br />
          meaningful products together?
        </h2>

        <p className="mt-8 text-lg text-zinc-600 leading-8">
          I’m currently exploring opportunities in
          Product Management, Product Strategy,
          and user-focused digital experiences.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">

  <a
    href="mailto:yourmail@gmail.com"
    className="
    px-7 py-4
    rounded-2xl
    border border-zinc-300
    bg-white
    text-zinc-800
    font-medium
    transition-all duration-300
    hover:-translate-y-1
    hover:shadow-[0_10px_30px_rgba(124,58,237,0.15)]
    hover:border-purple-500
    hover:text-purple-700
    "
  >
    Email Me
  </a>

  <a
    href="#"
    className="
    px-7 py-4
    rounded-2xl
    border border-zinc-300
    bg-white
    text-zinc-800
    font-medium
    transition-all duration-300
    hover:-translate-y-1
    hover:shadow-[0_10px_30px_rgba(124,58,237,0.15)]
    hover:border-purple-500
    hover:text-purple-700
    "
  >
    LinkedIn
  </a>

  <a
    href="#"
    className="
    px-7 py-4
    rounded-2xl
    border border-zinc-300
    bg-white
    text-zinc-800
    font-medium
    transition-all duration-300
    hover:-translate-y-1
    hover:shadow-[0_10px_30px_rgba(124,58,237,0.15)]
    hover:border-purple-500
    hover:text-purple-700
    "
  >
    GitHub
  </a>

</div>

        {/* Bottom */}
        <div className="mt-20 border-t border-zinc-200 pt-8 text-sm text-zinc-500">
          © 2026 Priya Nagasai. Designed with simplicity & purpose.
        </div>
      </div>
    </footer>
  );
}