"use client";

import CoreValueStats, { CoreStat } from "./core-value-stats";

export default function OurValues() {
  const stats: CoreStat[] = [
    {
      value: "4+",
      label: "Years of Expertise",
      description:
        "Delivering quality packaging solutions across Saudi Arabia and the region.",
    },
    {
      value: "20+",
      label: "Partners",
      description:
        "Working with trusted suppliers to maintain consistent supply and smooth operations.",
    },
    {
      value: "25+",
      label: "Experts",
      description:
        "A skilled team focused on efficient service and high-standard packaging solutions.",
      image:
        "https://images.pexels.com/photos/10360756/pexels-photo-10360756.jpeg",
    },
    {
      value: "50+",
      label: "Industries Supported",
      description:
        "Versatile packaging for food, chemicals, consumer goods, and more.",
    },
    {
      value: "100+",
      label: "Solutions Delivered",
      description:
        "Every delivery reflects our commitment to quality and client satisfaction.",
    },
  ];

  return <CoreValueStats stats={stats} />;
}
