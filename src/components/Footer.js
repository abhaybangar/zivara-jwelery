"use client";

export default function Footer() {
  const shopLinks = [
    { name: "Gold Earrings", href: "#catalog-section" },
    { name: "Gold Rings", href: "#catalog-section" },
    { name: "Diamond Necklaces", href: "#catalog-section" },
    { name: "Diamond Bangles", href: "#catalog-section" },
    { name: "Rose Gold Bracelets", href: "#catalog-section" },
    { name: "Investment Coins", href: "#catalog-section" }
  ];

  const storeCities = [
    "Chh. Sambhajinagar",
    "Pune",
    "Mumbai",
    "Nagpur",
    "Nashik",
    "Thane",
    "Kolhapur"
  ];

  return (
    <footer className="w-full bg-[#0C1B33] text-white pt-16 pb-8 px-4 border-t border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand Info */}
          <div>
            <div className="flex flex-col mb-4">
              <span className="font-serif text-2.5xl tracking-[0.2em] font-semibold text-white">
                ZIVARA
              </span>
              <span className="text-[8px] tracking-[0.4em] font-light text-accent-gold uppercase mt-0.5">
                Luxury Jewellery
              </span>
            </div>
            <p className="text-xs text-gray-300 font-light leading-relaxed mb-6">
              Experiencing jewellery is a sensory journey. Zivara brings together master Indian craftsmanship and certified diamonds to curate bespoke heirlooms for your most treasured moments.
            </p>
            <div className="space-y-2 text-xs font-light text-gray-300">
              <p className="flex items-center">
                <span className="text-accent-gold mr-2">📍</span> Opp. Akashwani Kendra, Jalna Road, Chh. Sambhajinagar
              </p>
              <p className="flex items-center">
                <span className="text-accent-gold mr-2">📞</span> +91 240 6611000
              </p>
              <p className="flex items-center">
                <span className="text-accent-gold mr-2">✉</span> contact@zivarajewels.com
              </p>
            </div>
          </div>

          {/* Column 2: Quick Shop Links */}
          <div>
            <h4 className="font-serif text-base font-semibold tracking-wider text-accent-gold mb-4 uppercase">
              Shop Collections
            </h4>
            <ul className="space-y-2 text-xs font-light text-gray-300">
              {shopLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href} className="hover:text-accent-gold transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Stores in Maharashtra */}
          <div>
            <h4 className="font-serif text-base font-semibold tracking-wider text-accent-gold mb-4 uppercase">
              Our Stores
            </h4>
            <ul className="space-y-2 text-xs font-light text-gray-300">
              {storeCities.map((city, idx) => (
                <li key={idx} className="flex items-center">
                  <span className="text-accent-gold mr-1.5">•</span>
                  <a href="#store-info" className="hover:text-accent-gold transition-colors duration-200">
                    {city} Store
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="font-serif text-base font-semibold tracking-wider text-accent-gold mb-4 uppercase">
              VIP Newsletter
            </h4>
            <p className="text-xs text-gray-300 font-light leading-relaxed mb-4">
              Subscribe to receive updates on gold rates, private store previews, and seasonal collection releases.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/10 text-white placeholder-gray-400 border border-[#C5A059]/30 rounded-lg py-2 px-3 text-xs focus:outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold transition-all duration-200"
                required
              />
              <button
                type="submit"
                className="w-full bg-[#C5A059] hover:bg-[#D4AF37] text-white py-2 px-4 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-md"
              >
                Join Guestlist
              </button>
            </form>
          </div>

        </div>

        {/* Sub-footer Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs font-light text-gray-400">
          <p>© 2026 Novel Jewels Ltd. (Zivara is a registered trademark of Novel Jewels Limited).</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent-gold transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-accent-gold transition-colors duration-200">Terms & Conditions</a>
            <a href="#" className="hover:text-accent-gold transition-colors duration-200">Jewellery Care</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
