"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import HeadingComponent from "@/app/Helpers/heading";

interface PortfolioItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  category: string;
  color: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: "supreme-group",
    title:
      "Plastic packaging products for packaging dyes and industrial food products(IML)",
    category: "Plastic Containers",
    image:
      "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2Fplastic%20container%20for%20ind.png?alt=media&token=0f6dfc07-b01c-45b8-b35f-ab4e70fe2768",
    color: "from-amber-600 to-amber-800",
  },
  {
    id: "newfound-global",
    title: "Iron and plastic drums for packing induustrial materials",
    category: "Barrels",
    image:
      "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2Fbarrels.png?alt=media&token=e56b87bd-726c-46e5-b270-0919a21c9e05",
    color: "from-slate-700 to-slate-900",
  },
  {
    id: "the-chiller",
    title: "Tinplate packaging for chemicals and pigments in various sizes.",
    category: "Industrial tin products",
    image:
      "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2Find%20tins%20p.png?alt=media&token=5a6b427a-da86-4576-9b0b-3e04b975c5f0",
    color: "from-blue-400 to-blue-600",
  },
  {
    id: "tech-startup",
    title:
      "Tinplate products specially for packaging industrial metal tin cans",
    category: "Industrial metal tin cans",
    image:
      "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2Find%20metal%20tin.png?alt=media&token=f86e79ed-3547-4f35-87d7-b366c0e54fcf",
    color: "from-purple-600 to-purple-800",
  },
  {
    id: "finance-app",
    title: "Tinplate products specially for packaging food tin products",
    category: "Food tin products",
    image:
      "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2Ffood%20tin.png?alt=media&token=3010afbd-e4bf-41aa-9fe0-490f5cf6342e",
    color: "from-green-600 to-green-800",
  },
  {
    id: "health-platform",
    title:
      "Plastic packaging products for packaging dyes and industrial chemical products",
    category: "Plastic Containers",
    image:
      "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2Fplastic%20containers.png?alt=media&token=ebd2ad65-1a66-4a2a-a707-d5c4615dd170",
    color: "from-teal-600 to-teal-800",
  },
];

const PortfolioShowcase = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollPosition = () => {
    const container = scrollContainerRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft < container.scrollWidth - container.clientWidth - 1
      );
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let timeout: ReturnType<typeof setTimeout> | null = null;
    const handleScroll = () => {
      if (timeout) return;
      timeout = setTimeout(() => {
        checkScrollPosition();
        timeout = null;
      }, 100);
    };

    checkScrollPosition();
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollTo({
        left:
          direction === "left"
            ? container.scrollLeft - scrollAmount
            : container.scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-10 bg-background" id="product">
      <div className="md:pl-20 pl-5 pr-0 mx-auto">
        <div className="flex items-center justify-between mb-12 pr-4">
          <div>
            <HeadingComponent text={"Our Products"} />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                canScrollLeft
                  ? "border-accent bg-accent text-accent-foreground hover:scale-110 hover:shadow-lg"
                  : "border-muted bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                canScrollRight
                  ? "border-accent bg-accent text-accent-foreground hover:scale-110 hover:shadow-lg"
                  : "border-muted bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto overflow-y-hidden scrollbar-hide pr-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="flex-shrink-0 w-[400px] group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  className={`relative rounded-3xl overflow-hidden bg-linear-to-br ${item.color} transition-all duration-500 group-hover:shadow-2xl`}
                  style={{ minHeight: 450 }}
                >
                  <div className="absolute top-6 left-6 z-10">
                    <div className="px-4 py-2 rounded-full bg-black/30 backdrop-blur-sm">
                      <span className="text-sm font-medium text-white">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="relative pt-20 p-8 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="text-lg md:text-lg font-medium text-white mb-4 leading-tight">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-lg text-white/90 leading-relaxed mb-6">
                          {item.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="relative w-full h-[250px] rounded-xl overflow-hidden shadow-lg mb-6">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={400}
                        height={250}
                        className="object-cover w-full h-full"
                        loading="lazy"
                      />
                    </div>

                    <div>
                      <div className="absolute -bottom-4 -right-4 w-32 h-32 opacity-20 pointer-events-none">
                        <div className="w-full h-full border border-white/30 rounded-full"></div>
                        <div className="absolute top-4 left-4 w-24 h-24 border border-white/20 rounded-full"></div>
                        <div className="absolute top-8 left-8 w-16 h-16 border border-white/10 rounded-full"></div>
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default PortfolioShowcase;
