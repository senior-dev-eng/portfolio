import { NavbarNew as Navbar } from "@/components/layout/NavbarNew";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

async function getPortfolioData() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/portfolio`, {
      cache: 'no-store', // Always get fresh data
    });

    if (!response.ok) {
      console.error('Failed to fetch portfolio data');
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    return null;
  }
}

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        {/* Hero Section */}
        <Hero data={data?.hero} />
        {/* About Section */}
        <About data={data?.about} />
        {/* Skills Section */}
        <Skills data={data?.techStack} />
        {/* Projects Section */}
        <Projects data={data?.projects} />
        {/* Experience Section */}
        <Experience />
        {/* Testimonials Section */}
        <Testimonials data={data?.testimonials} />
        {/* Contact Section */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}