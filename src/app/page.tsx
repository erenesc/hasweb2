import { Hero } from "@/components/Hero";
import { About } from "@/components/sections/About";
import { FeaturedVehicles } from "@/components/sections/FeaturedVehicles";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/sections/FAQ";
import { Blog } from "@/components/sections/Blog";

export default function Home() {
  return (
    <div className="w-full min-w-0 text-on-surface">
      <Hero />
      <About />
      <FeaturedVehicles />
      <Process />
      <FAQ />
      <Blog />
    </div>
  );
}
