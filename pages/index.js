import fs from "fs";
import Head from "next/head";
import path from "path";

// Portada portfolio autónoma (sin el layout Base del blog).
// La fuente de verdad del diseño es content/portfolio.html (HTML
// autocontenido); aquí solo se extraen title/meta description, el
// <style> y el contenido del <body> para servirlos con Next.
const Home = ({ title, description, style, bodyHtml }) => {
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
