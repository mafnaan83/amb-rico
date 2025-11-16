"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "./card";
import { Button } from "./button";
import HeadingComponent from "@/app/Helpers/heading";

export interface CoreStat {
  value: string;
  label: string;
  description: string;
  image?: string;
}

interface CoreValueStatsProps {
  title?: string;
  subtitle?: string;
  description?: string;
  stats: CoreStat[];
}

export default function CoreValueStats({
  title = "Delivering Quality and Consistency in Every Package",
  description = "From containers to complete packaging solutions, we provide durable, versatile, and efficient products that support businesses and enhance brand identity.",
  stats,
}: CoreValueStatsProps) {
  return (
    <section className="mx-auto py-16 px-4 sm:px-6 md:px-12 text-center bg-gradient-to-b from-gray-100 via-gray-50 to-gray-100">
      {/* Section header */}
      <div className="space-y-4 mb-12 flex flex-col items-center text-center">
        <HeadingComponent text="Core Values" />
        <h2 className="text-3xl max-w-5xl md:text-5xl font-semibold leading-tight text-foreground">
          {title}
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl">{description}</p>
      </div>

      {/* Flex container for cards */}
      <div className="flex flex-wrap justify-center gap-6 mt-10">
        {stats.map((item, i) => {
          const cardContent = (
            <CardContent className="relative z-10 p-6 space-y-3 text-left flex flex-col justify-end h-full">
              <div>
                <h3 className="text-4xl font-bold drop-shadow-md">
                  {item.value}
                </h3>
                <p className="text-sm font-semibold uppercase tracking-wide opacity-90">
                  {item.label}
                </p>
                <p className="text-sm leading-relaxed opacity-90">
                  {item.description}
                </p>
              </div>
              <Button
                variant="link"
                className={`px-0 text-sm font-medium mt-2 ${
                  item.image
                    ? "text-white hover:text-gray-200"
                    : "text-primary dark:text-primary"
                }`}
              >
                Learn more →
              </Button>
            </CardContent>
          );

          if (item.image) {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 200, damping: 10 },
                }}
                className="w-full sm:w-[45%] md:w-[40%] lg:w-[280px] perspective-1000"
              >
                <Card className="relative h-64 overflow-hidden border shadow-sm hover:shadow-lg transition text-white rounded-3xl">
                  <Image
                    src={item.image}
                    alt={item.label}
                    fill
                    className="absolute inset-0 object-cover w-full h-full"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  {cardContent}
                </Card>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="w-full sm:w-[45%] md:w-[40%] lg:w-[280px]"
            >
              <Card className="relative h-64 overflow-hidden border shadow-sm hover:shadow-lg transition text-gray-900 rounded-3xl">
                {cardContent}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
