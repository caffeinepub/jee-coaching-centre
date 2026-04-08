import { GraduationCap, Mail, MapPin, Phone } from "lucide-react";

const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

const COURSES = [
  "JEE Main Preparation",
  "JEE Advanced Preparation",
  "JEE Foundation (Class 11)",
  "Online Coaching",
  "Offline Coaching",
  "Demo Classes",
];

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="container mx-auto px-4 max-w-7xl py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <span className="font-display font-bold text-foreground text-lg block leading-none">
                  Apex JEE
                </span>
                <span className="text-xs text-muted-foreground">Academy</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              India's trusted JEE coaching centre. Empowering Class 11 & 12
              students to crack IIT JEE with expert guidance and proven
              methodology.
            </p>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href="tel:+912807762359"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth"
              >
                <Phone className="w-4 h-4 shrink-0 text-accent" />
                +91 2807 762 359
              </a>
              <a
                href="mailto:apex@apexjeeacademy.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-smooth"
              >
                <Mail className="w-4 h-4 shrink-0 text-accent" />
                apex@apexjeeacademy.com
              </a>
              <span className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-accent mt-0.5" />
                207 Homi Bhabha Road, Colaba, Mumbai 400005
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4">
              Our Courses
            </h4>
            <ul className="flex flex-col gap-2">
              {COURSES.map((course) => (
                <li key={course}>
                  <button
                    type="button"
                    onClick={() => scrollTo("#courses")}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth text-left"
                  >
                    {course}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display font-bold text-foreground mb-4">
              Office Hours
            </h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Mon – Fri</span>
                <span className="text-foreground font-medium">
                  8:00 AM – 8:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="text-foreground font-medium">
                  9:00 AM – 6:00 PM
                </span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-foreground font-medium">
                  10:00 AM – 4:00 PM
                </span>
              </div>
            </div>
            <div className="mt-5 p-3.5 bg-accent/10 border border-accent/20 rounded-xl">
              <p className="text-xs font-semibold text-accent mb-1">
                Free Demo Classes
              </p>
              <p className="text-xs text-muted-foreground">
                Register online or visit us in person. Demo available for all
                batches.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {year} Apex JEE Academy. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={utmLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-smooth underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
