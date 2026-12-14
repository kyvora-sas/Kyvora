import HumanSection from "@/components/HumanSection";
import ProcessSection from "@/components/ProcessSection";

/** Nosotros: enfoque del estudio y proceso de trabajo en seis fases. */
export default function AboutView() {
  return (
    <main id="contenido-principal" className="flex-1 pt-14 md:pt-16">
      <HumanSection headingLevel="h1" />
      <div className="content-auto">
        <ProcessSection />
      </div>
    </main>
  );
}
