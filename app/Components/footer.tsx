"use client";

import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  const socials = [
    {
      icon: <FaInstagram />,
      href: "https://instagram.com",
      color: "hover:text-pink-500",
    },
    {
      icon: <FaFacebookF />,
      href: "https://facebook.com",
      color: "hover:text-blue-600",
    },
    {
      icon: <FaLinkedinIn />,
      href: "https://linkedin.com",
      color: "hover:text-blue-500",
    },
  ];

  const links = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Products", href: "#product" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <footer className="relative bg-gray-200 pt-16 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-gray-300 via-gray-200 to-gray-300 opacity-30 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="lg:flex lg:justify-between lg:items-start gap-12">
          {/* Company info */}
          <div className="mb-10 lg:mb-0 max-w-md">
            <Image
              src="/amblogo.png"
              alt="Logo"
              width={120}
              height={50}
              priority
              className="h-12 w-auto"
            />
            <p className="text-gray-700 text-lg pt-5">
              Established in 2021, we provide high-quality packaging and
              container solutions across Saudi Arabia and the region, with
              efficient supply, import/export services, and seamless
              distribution.
            </p>
          </div>

          {/* Useful links */}
          <div className="mb-10 lg:mb-0">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Links</h3>
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-gray-700 text-lg hover:text-gray-900 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="mb-10 lg:mb-0">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Contact
            </h3>
            <p className="text-gray-700 text-lg">Email: sales@amb-intl.com</p>
            <p className="text-gray-700 text-lg">Phone: +966 53 289 0308</p>
            <p className="text-gray-700 text-lg">Whatsapp: +966 53 289 0308</p>
          </div>

          {/* Social links */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Follow us
            </h3>
            <div className="flex space-x-4">
              {socials.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 flex items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition-transform hover:scale-110 ${social.color}`}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-gray-300 pt-6 text-center text-gray-600 text-lg">
          &copy; {new Date().getFullYear()} Ambassador International. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
