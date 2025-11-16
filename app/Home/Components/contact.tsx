"use client";

import { ReactNode, useRef, useState } from "react";
import Link from "next/link";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import { motion, useInView } from "framer-motion";

type FadeProps = {
  children: ReactNode;
  delay?: number;
};

const FadeInWhenVisible = ({ children, delay = 0 }: FadeProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });
  const [selectedService, setSelectedService] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    // toast("Thanks! Our team will get back to you soon.");
    setForm({
      name: "",
      email: "",
      company: "",
      phone: "",
      service: "",
      message: "",
    });
    setSelectedService([]);
  };

  const servicesList = [
    { name: "Packaging", category: "Industrial" },
    { name: "Shipping", category: "Logistics" },
    { name: "Custom Solutions", category: "Design" },
  ];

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

  return (
    <div
      className="relative py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden"
      id="contact"
    >
      <div className="absolute inset-0 bg-gradient-radial from-gray-100 via-gray-50 to-gray-100 opacity-80 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-5 lg:gap-8"></div>
        <div className="max-w-7xl mx-auto">
          <div className="lg:grid lg:grid-cols-5 lg:gap-8">
            {/* Left side - Details */}
            <div className="mb-8 lg:mb-0 lg:col-span-2 max-w-sm">
              <FadeInWhenVisible>
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                  Request a Quote
                </h1>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.4}>
                <p className="text-lg text-gray-600 mb-8">
                  Tell us about your request through the form below. Our team
                  will quickly prepare a personalized quote and guide you
                  through the next steps.
                </p>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.5}>
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-500 mb-4">
                    Follow us:
                  </h2>
                  <div className="flex space-x-4">
                    {socials.map((social, index) => (
                      <Link
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-10 h-10 flex items-center justify-center rounded-full shadow-md bg-white text-gray-600 transition-transform hover:scale-105 ${social.color}`}
                      >
                        {social.icon}
                      </Link>
                    ))}
                  </div>
                </div>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.6}>
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-500">
                    Contact us
                  </h2>
                  <p className="text-gray-600">info@ambas-intl.com</p>
                  <p className="text-gray-600">+966 53 289 0308</p>
                </div>
              </FadeInWhenVisible>

              <FadeInWhenVisible delay={0.6}>
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-gray-500">
                    Address
                  </h2>
                  <p className="text-gray-600">Dammam - North Al-Khalidiyah</p>
                </div>
              </FadeInWhenVisible>
            </div>

            {/* Right side - Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 font-medium">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-2 rounded-md"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-2 rounded-md"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-medium">Company Name</label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-2 rounded-md"
                  />
                </div>

                <div>
                  <label className="block mb-1 font-medium">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-2 rounded-md"
                  />
                </div>

                {/* Services*/}
                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">
                    Service Interested In
                  </label>
                  <div className="flex flex-wrap gap-2 py-2">
                    {servicesList.map((service, index) => (
                      <div
                        key={index}
                        onClick={() => {
                          if (selectedService.includes(service.name)) {
                            setSelectedService(
                              selectedService.filter((s) => s !== service.name)
                            );
                          } else {
                            setSelectedService([
                              ...selectedService,
                              service.name,
                            ]);
                          }
                        }}
                        className={`inline-flex items-center justify-center px-4 py-2 border rounded-md cursor-pointer ${
                          selectedService.includes(service.name)
                            ? "border-black bg-gray-100"
                            : "border-gray-300"
                        }`}
                      >
                        {service.name}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block mb-1 font-medium">Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full border border-gray-300 p-2 rounded-md"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`text-white flex items-center scale-100 hover:scale-102 rounded-lg shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-gray-100 gap-2 px-6 py-2 bg-linear-to-r from-gray-500 via-gray-600 to-gray-700 ${
                  loading ? "opacity-60 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
                <span className="ml-1">→</span>
              </button>

              {success && (
                <p className="text-green-600 pt-2 text-sm">
                  Thank you! Your message has been sent.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
