import { Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandCard from "./components/BrandCard";
import DisclaimerBar from "./components/DisclaimerBar";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import MobileModal from "./components/MobileModal";
import { brands } from "./data/brands";

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function BrandGrid({ searchParamsPromise }: { searchParamsPromise: SearchParams }) {
  const searchParams = await searchParamsPromise;
  const gclid = typeof searchParams.gclid === 'string' ? searchParams.gclid : undefined;

  return (
    <section id="brands" className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-white text-center italic uppercase tracking-tighter mb-4">
            UK&apos;s Top <span className="text-accent">Rated Platforms</span>
          </h2>
          <div className="h-1.5 w-24 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {brands.map((brand, index) => (
            <BrandCard 
              key={brand.id} 
              brand={brand} 
              gclid={gclid} 
              index={index} 
            />
          ))}
        </div>

        <DisclaimerBar />
      </div>
    </section>
  );
}

export default function Home(props: { searchParams: SearchParams }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <Suspense fallback={
          <div className="py-20 text-center text-white">Loading platforms...</div>
        }>
          <BrandGrid searchParamsPromise={props.searchParams} />
        </Suspense>

        <AboutSection />
      </main>

      <Footer />

      <Suspense fallback={null}>
        <MobileModal brands={brands} />
      </Suspense>
    </div>
  );
}
