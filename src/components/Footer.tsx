import Image from "next/image";
import { MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { LinkedInIcon, FacebookIcon, GitHubIcon, InstagramIcon } from "@/components/ui/BrandIcons";

const footerLinks = {
  Services: [
    { name: "AI Chatbots & Agents", href: "#services" },
    { name: "AI Phone Receptionists", href: "#services" },
    { name: "n8n Automation", href: "#automation" },
    { name: "Web & Mobile Apps", href: "#services" },
  ],
  Company: [
    { name: "Our Work", href: "#work" },
    { name: "Process", href: "#process" },
    { name: "About & FAQ", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
  Resources: [
    { name: "WhatsApp", href: "https://wa.me/9779860428022" },
  ],
};

const socials = [
  { icon: LinkedInIcon, href: "https://www.linkedin.com/company/aiverotech/", label: "LinkedIn", bg: "bg-[#0A66C2]" },
  { icon: FacebookIcon, href: "https://www.facebook.com/aiverotechnp", label: "Facebook", bg: "bg-[#1877F2]" },
  { icon: InstagramIcon, href: "https://www.instagram.com/salongautam/", label: "Instagram", bg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_5%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]" },
  { icon: GitHubIcon, href: "https://github.com/mimcry", label: "GitHub", bg: "bg-[#24292F] ring-1 ring-white/25" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/6 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex flex-row items-center gap-2.5 mb-5">
              <Image
                src="/logo.svg"
                alt="AiveroTech"
                width={40}
                height={40}
                className="w-11 h-11 object-contain"
              />
              <span className="text-lg font-semibold tracking-tight leading-none">
                Aivero<span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">Tech</span>
              </span>
            </div>
            <p className="text-sm text-muted max-w-xs leading-relaxed mb-6">
              Software &amp; AI studio building AI agents, AI receptionists and
              n8n automations that run your business on autopilot.
            </p>
            <div className="space-y-2 text-sm text-muted">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-primary" />
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-white transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} AiveroTech. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/9779860428022"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105"
            >
              <WhatsAppIcon size={18} />
            </a>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 ${social.bg}`}
              >
                <social.icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
