import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Interests from "@/components/Interests";
import Nav from "@/components/Nav";
import Stack from "@/components/Stack";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Work />
      <Stack />
      <Interests />
      <Contact />
    </>
  );
}
