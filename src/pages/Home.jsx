import Hero from "../components/Hero";
import ProofOfWork from "../components/ProofOfWork";
import Experience from "../components/Experience";
import GitHubContributions from "../components/GitHubContributions";
import Skills from "../components/Skills";
import Connect from "../components/Connect";
import Footer from "../components/Footer";
import ScrollRevealText from "../components/fx/ScrollRevealText";

const Home = () => (
  <main className="mx-auto max-w-2xl px-5">
    <Hero />
    <section className="py-12">
      <ScrollRevealText as="p" className="text-balance text-center font-serif text-3xl leading-snug tracking-tight sm:text-4xl">
        Not chasing hype, chasing depth. Always hungry. Always shipping. No gatekeeping. No excuses.
      </ScrollRevealText>
    </section>
    <Experience />
    <ProofOfWork />
    <GitHubContributions />
    <Skills />
    <Connect />
    <Footer />
  </main>
);

export default Home;
