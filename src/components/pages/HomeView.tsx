import Hero from "@/components/Hero";
import ManifestoSection from "@/components/ManifestoSection";
import HomeHub from "@/components/home/HomeHub";
import HomeCta from "@/components/home/HomeCta";
import LegacyHashRedirect from "@/components/home/LegacyHashRedirect";

/** Portada compacta: propuesta de valor, mapa del sitio, manifiesto y una llamada a la acción. */
export default function HomeView() {
  return (
    <main id="contenido-principal" className="flex-1">
      <LegacyHashRedirect />
      <Hero />
      <HomeHub />
      <div className="content-auto">
        <ManifestoSection />
      </div>
      <div className="content-auto pt-16 md:pt-24 bg-[#080B12]">
        <HomeCta />
      </div>
    </main>
  );
}
