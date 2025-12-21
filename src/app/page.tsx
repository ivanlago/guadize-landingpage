import Hero from "@/components/Hero";
import Intelligence from "@/components/Intelligence";
import About from "@/components/About";
import Subscription from "@/components/Subscription";
import Footer from "@/components/Footer";
import Footer2 from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Intelligence />
      <About />
      <Subscription />
      <Footer2 />
      {/* <Footer /> */}
    </main>
  );
}
