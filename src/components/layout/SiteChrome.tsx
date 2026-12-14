import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/**
 * Estructura común de las páginas del sitio: barra superior fija, contenido y pie.
 * Cada página define su propio `<main id="contenido-principal">`.
 */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080B12] text-white flex flex-col font-sans selection:bg-[#1677FF] selection:text-white">
      <Navbar />
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer />
    </div>
  );
}
