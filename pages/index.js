import fs from "fs";
import Head from "next/head";
import path from "path";
import { useEffect } from "react";

// Portada portfolio autónoma (sin el layout Base del blog).
// La fuente de verdad del diseño es content/portfolio.html (HTML
// autocontenido); aquí solo se extraen title/meta description, el
// <style> y el contenido del <body> para servirlos con Next.
// Idiomas: el body de portfolio.html contiene dos contenedores,
// data-lang="en" (visible por defecto) y data-lang="es" (hidden).
// Un <script> inline dentro de dangerouslySetInnerHTML no se
// ejecutaría en React, así que el selector EN | ES se cablea aquí
// con useEffect tras la hidratación: alterna visibilidad, guarda la
// preferencia en localStorage y actualiza <html lang>, aria-pressed,
// título y meta description.
const TITLES = {
  en: "Javier Pelegrín González — Electrical design, industrial automation and embedded systems",
  es: "Javier Pelegrín González — Diseño eléctrico, automatización industrial y sistemas embebidos",
};
const DESCRIPTIONS = {
  en: "Portfolio of Javier Pelegrín González: electrical design and technical office work, Siemens industrial automation, ESP32/STM32/RP2040 embedded systems and component-level electronics. Barcelona, Spain.",
  es: "Portfolio de Javier Pelegrín González: diseño eléctrico y oficina técnica, automatización industrial Siemens, sistemas embebidos ESP32/STM32/RP2040 y electrónica a nivel de componente. Barcelona, España.",
};

const Home = ({ title, description, style, bodyHtml }) => {
  useEffect(() => {
    const setLang = (lang) => {
      document.querySelectorAll("[data-lang]").forEach((el) => {
        el.hidden = el.getAttribute("data-lang") !== lang;
      });
      document.querySelectorAll("[data-set-lang]").forEach((btn) => {
        btn.setAttribute(
          "aria-pressed",
          String(btn.getAttribute("data-set-lang") === lang)
        );
      });
      document.documentElement.lang = lang;
      document.title = TITLES[lang];
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", DESCRIPTIONS[lang]);
      try {
        localStorage.setItem("portfolio-lang", lang);
      } catch (e) {
        /* almacenamiento no disponible: se ignora */
      }
    };
    const onClick = (event) => {
      const btn = event.target.closest("[data-set-lang]");
      if (btn) setLang(btn.getAttribute("data-set-lang"));
    };
    document.addEventListener("click", onClick);
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-lang");
    } catch (e) {
      /* almacenamiento no disponible: se ignora */
    }
    if (saved === "es" || saved === "en") setLang(saved);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content="Javier Pelegrín González" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <style dangerouslySetInnerHTML={{ __html: style }} />
      </Head>
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
};

export default Home;

export const getStaticProps = async () => {
  const html = fs.readFileSync(
    path.join(process.cwd(), "content", "portfolio.html"),
    "utf-8"
  );
  const pick = (regex, label) => {
    const match = html.match(regex);
    if (!match) throw new Error(`content/portfolio.html: falta ${label}`);
    return match[1].trim();
  };
  return {
    props: {
      title: pick(/<title>([\s\S]*?)<\/title>/, "<title>"),
      description: pick(
        /<meta name="description" content="([^"]*)">/,
        "meta description"
      ),
      style: pick(/<style>([\s\S]*?)<\/style>/, "<style>"),
      bodyHtml: pick(/<body>([\s\S]*?)<\/body>/, "<body>"),
    },
  };
};
