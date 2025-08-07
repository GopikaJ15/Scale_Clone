import React from 'react';
import { Facebook, Linkedin, Twitter } from 'lucide-react';

interface FooterLink {
  name: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const ScaleFooter: React.FC = () => {
  const footerSections: FooterSection[] = [
    {
      title: "PRODUCTS",
      links: [
        { name: "Scale Data Engine", href: "#" },
        { name: "Scale GenAI Platform", href: "#" },
        { name: "Scale Donovan", href: "#" },
      ]
    },
    {
      title: "COMPANY",
      links: [
        { name: "About", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Security", href: "#" },
        { name: "Terms", href: "#" },
        { name: "Privacy", href: "#" },
        { name: "SPL Program 2026", href: "#" },
      ]
    },
    {
      title: "RESOURCES",
      links: [
        { name: "Blog", href: "#" },
        { name: "Contact Us", href: "#" },
        { name: "Customers", href: "#" },
        { name: "Events", href: "#" },
        { name: "Open Datasets", href: "#" },
        { name: "Documentation", href: "#" },
        { name: "Guides", href: "#" },
        { name: "Community", href: "#" },
        { name: "AI Readiness Report 2024", href: "#" },
        { name: "Research", href: "#" },
      ]
    },
    {
      title: "GUIDES",
      links: [
        { name: "Data Labeling", href: "#" },
        { name: "ML Model Training", href: "#" },
        { name: "Diffusion Models", href: "#" },
        { name: "Guide to AI for eCommerce", href: "#" },
        { name: "Computer Vision Applications", href: "#" },
        { name: "Large Language Models", href: "#" },
      ]
    }
  ];

  const governmentSection = {
    title: "GOVERNMENT",
    links: [
      { name: "Defense", href: "#" },
      { name: "Federal", href: "#" },
      { name: "Public Sector", href: "#" },
    ]
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-12">
          {/* Products Column */}
          <div className="space-y-6">
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {footerSections[0].title}
            </h3>
            <ul className="space-y-4">
              {footerSections[0].links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm leading-relaxed"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Government Section - under Products */}
            <div className="pt-4 space-y-6">
              <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                {governmentSection.title}
              </h3>
              <ul className="space-y-4">
                {governmentSection.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-200 text-sm leading-relaxed"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Company Column */}
          <div className="space-y-6">
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {footerSections[1].title}
            </h3>
            <ul className="space-y-4">
              {footerSections[1].links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm leading-relaxed"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="space-y-6">
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {footerSections[2].title}
            </h3>
            <ul className="space-y-4">
              {footerSections[2].links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm leading-relaxed"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides Column */}
          <div className="space-y-6">
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              {footerSections[3].title}
            </h3>
            <ul className="space-y-4">
              {footerSections[3].links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm leading-relaxed"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us Column */}
          <div className="space-y-6">
            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider">
              FOLLOW US
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400 mb-4 md:mb-0">
            Copyright © 2025 Scale AI, Inc. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              Terms of Use
            </a>
            <span className="text-gray-600">&</span>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ScaleFooter;