"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HorizontalProductCards() {
  const products = [
    {
      id: 1,
      name: "Metal Packaging",
      image:
        "https://images.pexels.com/photos/10360756/pexels-photo-10360756.jpeg",
    },
    {
      id: 2,
      name: "Plastic Containers",
      image:
        "https://images.pexels.com/photos/10360756/pexels-photo-10360756.jpeg",
    },
    {
      id: 3,
      name: "Tin Cans",
      image:
        "https://images.pexels.com/photos/10360756/pexels-photo-10360756.jpeg",
    },
    {
      id: 4,
      name: "Industrial Drums",
      image:
        "https://images.pexels.com/photos/10360756/pexels-photo-10360756.jpeg",
    },
  ];

  return (
    <div className="w-full overflow-x-auto py-6">
      <div className="flex gap-5 px-4 w-max">
        {products.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.05, y: -4 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 shadow-md rounded-2xl p-4 min-w-[240px] hover:shadow-xl duration-300"
          >
            <div className="relative w-full h-40 rounded-xl overflow-hidden">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>
            <h3 className="mt-3 text-white text-lg font-semibold">
              {item.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
