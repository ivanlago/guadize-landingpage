import Hero from "@/components/Hero";
import Intelligence from "@/components/Intelligence";
import About from "@/components/About";
import Subscription from "@/components/Subscription";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeaderCopy from "@/components/Header-copy";

export default function Home() {
  return (
    <main>
      <HeaderCopy />
      <Hero />
      <Intelligence />
      <About />
      <Subscription />
      <Footer />
    </main>
  );
}
