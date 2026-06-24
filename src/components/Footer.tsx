import React from "react";
import * as Icons from "lucide-react";
import siteData from "../data/siteData.json";

const Footer: React.FC = () => {
  const { personal, footer } = siteData;

  const currentYear = new Date().getFullYear().toString();
  const copyrightText = footer.copyright
    .replace("{year}", currentYear)
    .replace("{name}", personal.name);

  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-6">
          <p className="text-sm text-gray-400">
            {copyrightText}
          </p>
        </div>

        <div className="flex justify-center space-x-6 flex-wrap">
          {footer.socialLinks.map((link, index) => {
            const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[link.icon] || Icons.HelpCircle;
            return (
              <a
                key={index}
                href={link.href}
                className="flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors duration-200"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconComponent size={16} />
                <span className="text-sm hidden sm:inline">{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
