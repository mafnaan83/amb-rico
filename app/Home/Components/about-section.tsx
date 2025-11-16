"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Package, Truck, Globe, CheckCircle } from "lucide-react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const products = [
    "Metal Tin Containers",
    "Plastic Containers",
    "Iron & Plastic Drums",
    "IBC Tanks",
    "Plastic Rolls",
  ];

  const features = [
    {
      icon: Package,
      title: "High Quality",
      description:
        "Products that meet the highest international quality standards",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description:
        "Efficient and reliable transportation and distribution services",
    },
    {
      icon: Globe,
      title: "Import & Export",
      description: "Extensive local and international supply network",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-black">
            Complete Solution in Packaging & Container Supply
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg leading-relaxed mb-6 text-black">
              Ambassador International was established in 2021, and we have been
              working for more than 4 years in supplying wholesale and retail
              packaging materials, providing empty containers of various types
              and sizes.
            </p>
            <p className="text-lg leading-relaxed mb-6 text-black">
              We also offer transportation and distribution services to ensure
              fast and efficient delivery, in addition to import and export
              activities that expand our product options locally and
              internationally.
            </p>
            <p className="text-lg leading-relaxed text-black">
              Thanks to our experience and clients, we have become one of the
              trusted suppliers in the Saudi and regional market for packaging
              and filling materials solutions that contribute to our
              clients&apos; success.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold mb-6 text-black">
              We Provide a Wide Range of Products Including:
            </h3>
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-3 bg-gray-600 p-4 rounded-lg shadow-card hover:shadow-elegant transition-shadow"
              >
                <CheckCircle className="text-primary w-6 h-6 flex-shrink: 0;" />
                <span className="text-lg">{product}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="bg-white p-8 rounded-xl shadow-card hover:shadow-elegant transition-all group"
            >
              <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
