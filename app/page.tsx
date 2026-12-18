import { DealBuilder } from "@/components/DealBuilder";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LatencySimulator } from "@/components/LatencySimulator";
import { PilotSelectionProvider } from "@/components/PilotSelection";
import { Playbook } from "@/components/Playbook";
import { StartupCatalog } from "@/components/StartupCatalog";
import { TopBar } from "@/components/TopBar";
import { ZeroCustody } from "@/components/ZeroCustody";
import { getStartupCatalog } from "@/lib/startups";
import { OrquestacionN4 } from "@/components/OrquestacionN4";
import { DualidadN4 } from "@/components/DualidadN4";
import { VentureN4 } from "@/components/VentureN4";

export const revalidate = 300;

export default async function HomePage() {
  const { startups, source } = await getStartupCatalog();

  return (
    <PilotSelectionProvider>
      <TopBar />
      <main>
        <VentureN4 venture="08" />
        <OrquestacionN4 sitio="Pay Mex Alfa" modulo="Pilotos con startups y custodia cero" />
        <DualidadN4 sitio="Pay Mex Alfa" modulo="Pilotos con startups y custodia cero" />
        <Hero startups={startups} />
        <Playbook />
        <LatencySimulator />
        <StartupCatalog startups={startups} source={source} />
        <ZeroCustody />
        <DealBuilder startups={startups} />
      </main>
      <Footer />
    </PilotSelectionProvider>
  );
}
