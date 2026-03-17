import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Transformations from '@/components/sections/Transformations';
import Testimonials from '@/components/sections/Testimonials';
import OurTeam from '@/components/sections/OurTeam';
import Founder from '@/components/sections/Founder';
import Services from '@/components/sections/Services';
import Stats from '@/components/sections/Stats';
import FAQ from '@/components/sections/FAQ';
import Blogs from '@/components/sections/Blogs';
import ContactFooter from '@/components/sections/ContactFooter';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Transformations />
      <Testimonials />
      <OurTeam />
      <Founder />
      <Services />
      <Stats />
      <FAQ />
      <Blogs />
      <ContactFooter />
    </main>
  );
}
