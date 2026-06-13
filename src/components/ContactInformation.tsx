import { Github, Linkedin } from "lucide-react";

interface ContactInformationProps {
  githubUrl: string;
  linkedinUrl: string;
}

export default function ContactInformation({
  githubUrl,
  linkedinUrl,
}: ContactInformationProps) {
  const socialLinks = [
    {
      href: linkedinUrl,
      icon: Linkedin,
      label: "LinkedIn",
      ariaLabel: "LinkedIn profile",
      external: true,
    },
    {
      href: githubUrl,
      icon: Github,
      label: "GitHub",
      ariaLabel: "GitHub profile",
      external: true,
    },
  ];

  return (
      <div className="flex gap-6">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="flex flex-col items-center"
              aria-label={link.ariaLabel}
            >
              <div className="mb-4 p-3 border border-gray-700 rounded-full text-gray-400 hover:border-teal-700 hover:text-teal-400 hover:-translate-y-1 transition-all duration-200">
                <Icon size={24} />
              </div>
            </a>
          );
        })}
      </div>
  );
}
