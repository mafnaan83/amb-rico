import React from "react";
import { HeroSection } from "./Components/hero-section";
import AboutUsSection from "../Helpers/about-us-section";
import ProjectsPage from "./Components/product-section";
import OurValues from "./Components/our-values-section/core-values";
import PortfolioShowcase from "./Components/products-we-have";
import ContactPage from "./Components/contact";

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      {/* <About /> */}
      <AboutUsSection
        heading="ABOUT US"
        title={"Delivering Quality Packaging Solutions Across Saudi Arabia"}
        paragraphs={[
          "Ambassador International, established in 2021, has grown into a trusted supplier of high-quality packaging materials across Saudi Arabia and the wider region. For over four years, we have specialized in the wholesale and retail supply of empty containers in a wide range of types, sizes, and specifications to meet the diverse needs of our clients.",
          "✅ Wide range of empty containers in various types and sizes",
          "✅ Wholesale, retail, and fast delivery with reliable logistics",
          "✅ Import–export services offering expanded product choices",
        ]}
        imageSrc={
          "https://firebasestorage.googleapis.com/v0/b/manarat-alofoq.firebasestorage.app/o/rico-amb%2F-high-quality-realistic-image-of-hands-holding-a-b.png?alt=media&token=e2f8c617-0fb3-483a-8518-b0ddc5b49bfc"
        }
        imagePosition="left"
      />
      <ProjectsPage />
      <OurValues />
      <PortfolioShowcase />
      <ContactPage />
    </div>
  );
};

export default HomePage;
