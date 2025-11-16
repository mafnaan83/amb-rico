import { ProjectCard } from "./product-card";
import HeadingComponent from "@/app/Helpers/heading";

export default function ProjectsPage() {
  return (
    <div className="container mx-auto py-12 px-5" id="services">
      <HeadingComponent className="pb-10" text={"Solutions We Offer"} />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          title="Integrated packaging solutions"
          description="End-to-end packaging options designed for different industries, offering multiple formats, sizes, and finishes while maintaining high quality and smooth performance."
          imgSrc="https://firebasestorage.googleapis.com/v0/b/jscomputer-603dc.firebasestorage.app/o/amb-rico%2F-ultra-realistic-image-of-a-modern-packaging-displ.png?alt=media&token=f85518b7-53d7-4b5d-b86f-878516ea94dc"
        />

        <ProjectCard
          title="Packaging Printing Services"
          description="Custom-printed or plain packaging tailored to your brand. Enhance product presentation and create a stronger, more memorable customer experience."
          imgSrc="https://firebasestorage.googleapis.com/v0/b/jscomputer-603dc.firebasestorage.app/o/amb-rico%2F-ultra-realistic-studio-photo-of-custom-printed-pa.png?alt=media&token=5c92545e-2571-4101-a082-9ddfffe848d8"
        />

        <ProjectCard
          title="Supply of Packaging Materials"
          description="A wide selection of metal, plastic, and industrial packaging products that meet the needs of commercial and industrial sectors with consistent quality and durability."
          imgSrc="https://firebasestorage.googleapis.com/v0/b/jscomputer-603dc.firebasestorage.app/o/amb-rico%2F-ultra-realistic-photograph-of-a-modern-packaging-.png?alt=media&token=a2c9f044-2863-4191-aa53-e19758f2b7c5"
        />
      </div>
    </div>
  );
}
