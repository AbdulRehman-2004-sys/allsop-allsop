import Link from "next/link";
import {
  Facebook,
  Linkedin,
  Instagram,
  Twitter,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#002E53] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white flex items-center justify-center rounded-sm">
                <span className="text-[#002E53] font-bold text-xl uppercase">
                  A
                </span>
              </div>
              <span className="font-bold text-xl tracking-tighter">
                ALLSOPP <span className="font-light">&</span> ALLSOPP
              </span>
            </div>
            <p className="text-[#B8CFD6] text-sm leading-relaxed max-w-xs">
              Dubai's award-winning real estate agency. Providing premium
              property solutions since 2008.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B8CFD6] hover:text-[#002E53] transition-all duration-300"
              >
                <Facebook size={18} />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B8CFD6] hover:text-[#002E53] transition-all duration-300"
              >
                <Linkedin size={18} />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B8CFD6] hover:text-[#002E53] transition-all duration-300"
              >
                <Instagram size={18} />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B8CFD6] hover:text-[#002E53] transition-all duration-300"
              >
                <Twitter size={18} />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#B8CFD6] font-bold mb-8 text-[11px] tracking-[0.2em] uppercase">
              Services
            </h4>
            <ul className="space-y-4 text-white/70 text-sm font-medium">
              <li>
                <Link
                  href="/buy"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Residential Sales
                </Link>
              </li>
              <li>
                <Link
                  href="/rent"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Residential Lettings
                </Link>
              </li>
              <li>
                <Link
                  href="/commercial"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Commercial
                </Link>
              </li>
              <li>
                <Link
                  href="/off-plan"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Off-Plan Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/mortgages"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Mortgage Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#B8CFD6] font-bold mb-8 text-[11px] tracking-[0.2em] uppercase">
              Company
            </h4>
            <ul className="space-y-4 text-white/70 text-sm font-medium">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Market Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/podcasts"
                  className="hover:text-[#B8CFD6] transition-colors"
                >
                  Media & Podcasts
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-[#B8CFD6] font-bold mb-8 text-[11px] tracking-[0.2em] uppercase">
              Subscribe
            </h4>
            <p className="text-white/60 text-xs mb-6 font-medium">
              Get the latest Dubai real estate market updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-white/5 border border-white/10 px-4 py-3 text-sm outline-none focus:border-[#B8CFD6] w-full"
              />
              <button className="bg-[#B8CFD6] text-[#002E53] px-4 py-3 font-bold transition-colors hover:bg-white">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-widest text-white/40 uppercase">
          <p>© 2026 Allsopp & Allsopp. Real Estate Elevated.</p>
          <div className="flex gap-8">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
