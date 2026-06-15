export const Nav = () => {
  return (
    <nav className="min-w-screen-xl w-full flex justify-between items-center p-4 fixed">
      <h1 className="uppercase font-bold text-4xl text-white">MYWAIFU</h1>
      <ul className="flex justify-center items-center gap-8 text-[#345CAD] font-medium">
        <li>Home</li>
        <li>Galeri</li>
        <li>Contact CS</li>
      </ul>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-[#345CAD] text-white pt-12 pb-6 px-6">
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold mb-3">MYWAIFU</h1>
          <p className="text-sm text-white/70">
            Platform terbaik untuk melihat galeri dan konten favorit kamu dengan
            tampilan modern dan elegan.
          </p>
        </div>

        {/* Menu */}
        <div>
          <h2 className="font-semibold mb-3 text-lg">Navigation</h2>
          <ul className="space-y-2 text-white/80">
            <li className="hover:text-white transition">Home</li>
            <li className="hover:text-white transition">Galeri</li>
            <li className="hover:text-white transition">Contact CS</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-semibold mb-3 text-lg">Contact</h2>
          <p className="text-white/70 text-sm">Email: support@mywaifu.com</p>
          <p className="text-white/70 text-sm">Instagram: @mywaifu.id</p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/20 mt-10 pt-4 text-center text-sm text-white/60">
        © {new Date().getFullYear()} MYWAIFU. All rights reserved.
      </div>
    </footer>
  );
};
