import Hero from "../components/Hero";
import ProofOfWork from "../components/ProofOfWork";
import Experience from "../components/Experience";
import GitHubContributions from "../components/GitHubContributions";
import Skills from "../components/Skills";
import Connect from "../components/Connect";
import Footer from "../components/Footer";

const Home = () => (
  <main className="mx-auto max-w-2xl px-5">
    <Hero />
    <Experience />
    <ProofOfWork />
    <GitHubContributions />
    <Skills />
    <Connect />
    <Footer />
  </main>
);

export default Home;
