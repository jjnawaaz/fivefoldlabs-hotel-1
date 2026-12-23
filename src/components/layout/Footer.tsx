import { motion } from "motion/react";
import { footerNavigation, sectionLinks } from "../../data/navigation";
import { siteContent, siteIdentity } from "../../data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background-deep px-6 pt-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-360">
        {/* MAIN FOOTER */}
        <div className="grid grid-cols-1 gap-14 pb-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* BRAND */}
          <div className="lg:col-span-5">
            <a
              href={sectionLinks.home}
              className="inline-block font-display text-4xl font-light tracking-[0.2em] text-foreground md:text-5xl"
            >
              {siteIdentity.name}
            </a>

            <p className="mt-3 text-[10px] tracking-[0.35em] text-primary">
              {siteIdentity.descriptor}
            </p>

            <p className="mt-8 max-w-sm text-sm leading-7 text-secondary">
              {siteContent.footerDescription}
            </p>

            <p className="mt-10 font-script text-3xl text-primary">
              {siteIdentity.signature}
            </p>
          </div>

          {/* EXPLORE */}
          <div className="lg:col-span-3">
            <p className="mb-7 text-[10px] tracking-[0.3em] text-primary">
              {siteContent.footerExploreHeading}
            </p>

            <ul className="space-y-4">
              {footerNavigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-secondary transition-colors duration-300 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="lg:col-span-4">
            <p className="mb-7 text-[10px] tracking-[0.3em] text-primary">
              {siteContent.footerContactHeading}
            </p>

            <div className="space-y-5 text-sm text-secondary">
              <div>
                <p className="mb-2 text-xs tracking-wider text-foreground">
                  {siteContent.reservationsHeading}
                </p>
                <a
                  href={sectionLinks.booking}
                  className="transition-colors duration-300 hover:text-primary"
                >
                  {siteContent.reservationsLink}
                </a>
              </div>

              <div>
                <p className="mb-2 text-xs tracking-wider text-foreground">
                  {siteContent.enquiriesHeading}
                </p>
                <p>{siteContent.enquiriesDescription}</p>
              </div>

              <a
                href={sectionLinks.booking}
                className="inline-flex items-center gap-3 border-b border-primary/50 pb-2 text-xs tracking-[0.2em] text-primary transition-colors duration-300 hover:border-primary hover:text-primary-light"
              >
                {siteContent.enquiryAction}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-5 border-t border-border py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] tracking-wider text-muted">
            © {new Date().getFullYear()} {siteIdentity.name}.{" "}
            {siteContent.copyrightSuffix}
          </p>

          <a
            href={sectionLinks.home}
            className="group inline-flex items-center gap-3 text-[10px] tracking-[0.2em] text-secondary transition-colors hover:text-primary"
          >
            {siteContent.backToTop}
            <motion.span
              className="inline-block"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
            >
              ↑
            </motion.span>
          </a>
        </div>
      </div>
    </footer>
  );
}
