import { useState } from "react";
import Header from "./componentes/Header";
import Hero from "./componentes/Hero";
import About from "./componentes/About";
import Skills from "./componentes/Skills";
import Projects from "./componentes/Projects";
import Experience from "./componentes/Experience";
import Education from "./componentes/Education";
import Contact from "./componentes/Contact";
import Footer from "./componentes/Footer";
import { content } from "./data/content";
import "./styles.css";

export default function App() {
  const [lang, setLang] = useState("es");
  const t = content[lang];

  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Skills t={t} />
        <Projects t={t} />
        <Experience t={t} />
        <Education t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
