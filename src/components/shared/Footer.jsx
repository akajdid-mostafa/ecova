import Link from "next/link";
import { services } from "@/data/services";
import { projects } from "@/data/projects";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
];

const utilityLinks = [
  { label: "404", href: "/404" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
  { label: "Projects Details", href: `/projects/${projects[0].slug}` },
  { label: "Service Details", href: `/services/${services[0].slug}` },
];

export default function Footer() {
  const handleBackToTop = () => {
    if (typeof window !== "undefined" && window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-dark text-white pt-24 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Col 1 */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Follow Us</h4>
            <div className="flex gap-4 mb-8">
              <a href="https://facebook.com/ecova" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:text-brand-dark hover:border-brand-primary transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z" /></svg>
              </a>
              <a href="https://twitter.com/ecova" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:text-brand-dark hover:border-brand-primary transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256"><path d="M214.75,211.71l-62.6-98.38,61.77-67.95a8,8,0,0,0-11.84-10.76L143.24,99.34,102.75,35.71A8,8,0,0,0,96,32H48a8,8,0,0,0-6.75,12.3l62.6,98.37-61.77,68a8,8,0,1,0,11.84,10.76l58.84-64.72,40.49,63.63A8,8,0,0,0,160,224h48a8,8,0,0,0,6.75-12.29Z" /></svg>
              </a>
              <a href="https://instagram.com/ecova" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:text-brand-dark hover:border-brand-primary transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" /></svg>
              </a>
              <a href="https://linkedin.com/company/ecova" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand-primary hover:text-brand-dark hover:border-brand-primary transition-all">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256"><path d="M216,24H40A16,16,0,0,0,24,40V216a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V40A16,16,0,0,0,216,24ZM96,176a8,8,0,0,1-16,0V112a8,8,0,0,1,16,0ZM88,96a12,12,0,1,1,12-12A12,12,0,0,1,88,96Zm96,80a8,8,0,0,1-16,0V140a20,20,0,0,0-40,0v36a8,8,0,0,1-16,0V112a8,8,0,0,1,15.79-1.78A36,36,0,0,1,184,140Z" /></svg>
              </a>
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              A modular template inspired by sustainable infrastructure, designed for adaptable, clear, and modern brands.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Main Pages</h4>
            <ul className="flex flex-col gap-3 text-gray-400">
              {mainLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Utility Pages</h4>
            <ul className="flex flex-col gap-3 text-gray-400">
              {utilityLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="font-semibold text-lg mb-6">
              Subscribe to our newsletter for weekly updates, market and special offers.
            </h4>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="example@gmail.com"
                className="w-full bg-transparent border-b border-white/20 py-3 pr-12 focus:outline-none focus:border-brand-primary text-white placeholder-gray-500 transition-colors"
              />
              <button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-brand-primary text-brand-dark w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white transition-colors"
                aria-label="Subscribe"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 256 256"><path d="M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14L120.65,160l44.69-44.69a8,8,0,0,0-11.31-11.31L109.34,148.69,37.53,111.35,226.2,53.07Z" /></svg>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-12 mt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-12">
            <div className="space-y-1">
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Call Us</p>
              <p className="text-lg">+1 (212) 555 - 4831</p>
              <a href="mailto:info.ecova@gmail.com" className="text-gray-400 hover:text-brand-primary transition-colors">
                info.ecova@gmail.com
              </a>
            </div>

            <div className="space-y-1">
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">Visit Us</p>
              <p className="text-lg">245 West 14th street</p>
              <p className="text-gray-400">New York, NY 11201</p>
            </div>

            <div className="flex md:justify-end">
              <button
                onClick={handleBackToTop}
                className="group flex items-center gap-3 px-5 py-3 rounded-full border border-white/20 hover:border-brand-primary hover:bg-brand-primary hover:text-brand-dark transition-all"
                aria-label="Back to top"
              >
                <span className="text-sm font-medium">Back to top</span>
                <svg className="w-4 h-4 transition-transform group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ECOVA full-width */}
      <div className="w-full flex justify-center overflow-hidden leading-none mt-4 px-4">
        <h2 className="text-brand-primary font-bold tracking-tight whitespace-nowrap leading-[0.85] text-[clamp(3rem,18vw,20rem)]">
          ECOVA
        </h2>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 mt-8 pt-6 border-t border-white/5 gap-4">
          <p>All Rights Reserved By Pentaclay 2026</p>
          <div className="flex gap-6 mt-2 md:mt-0">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
