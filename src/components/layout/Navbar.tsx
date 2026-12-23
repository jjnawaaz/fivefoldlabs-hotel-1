import { useState } from "react";
import { motion } from "motion/react";
import { underlineVariants } from "../../animations/variants";
import { buttonFillVariants } from "../../animations/variants";
import {
  mainNavigation,
  navigationContent,
  sectionLinks,
} from "../../data/navigation";
import { siteIdentity } from "../../data/site";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 md:px-12 lg:px-20">
        {/* Logo */}
        <a href={sectionLinks.home} className="flex flex-col">
          <span className="font-display text-2xl font-medium tracking-[0.18em] text-foreground">
            {siteIdentity.name}
          </span>
          <span className="mt-0.5 text-[9px] tracking-[0.35em] text-primary">
            {siteIdentity.descriptor}
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 lg:flex">
          {mainNavigation.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial="rest"
              animate="rest"
              whileHover="hover"
              className="relative py-2 text-[11px] font-medium tracking-[0.12em] text-secondary transition-colors duration-300 hover:text-primary"
            >
              {link.label}

              <motion.span
                variants={underlineVariants}
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-primary"
              />
            </motion.a>
          ))}
        </div>

        {/* Booking Button */}
        <motion.a
          href={sectionLinks.booking}
          initial="rest"
          animate="rest"
          whileHover="hover"
          className="group relative hidden overflow-hidden border border-primary-dark px-6 py-3 text-[10px] font-medium tracking-[0.18em] text-primary lg:block"
        >
          {/* Brown fill: left to right */}
          <motion.span
            variants={buttonFillVariants}
            className="absolute inset-0 origin-left bg-primary-dark"
          />

          {/* Button text */}
          <span className="relative z-10 transition-colors duration-300 group-hover:text-foreground">
            {navigationContent.bookingLabel}
          </span>
        </motion.a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={
            isMenuOpen
              ? navigationContent.closeMenu
              : navigationContent.openMenu
          }
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex flex-col gap-1.5 lg:hidden"
        >
          <span
            className={`h-px w-7 bg-primary transition-transform duration-300 ${isMenuOpen ? "translate-y-[4px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-7 bg-primary transition-transform duration-300 ${isMenuOpen ? "-translate-y-[3px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-background transition-all duration-300 lg:hidden ${
          isMenuOpen ? "max-h-96" : "max-h-0 border-t-0"
        }`}
      >
        <div className="flex flex-col px-6 py-5">
          {mainNavigation.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-white/10 py-4 text-xs tracking-[0.15em] text-secondary transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}

          <a
            href={sectionLinks.booking}
            onClick={() => setIsMenuOpen(false)}
            className="mt-5 border border-primary px-6 py-4 text-center text-[10px] tracking-[0.18em] text-primary"
          >
            {navigationContent.bookingLabel}
          </a>
        </div>
      </div>
    </header>
  );
}
