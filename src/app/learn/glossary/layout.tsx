import { glossaryTerms } from "@/content/learn/glossary";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Crypto Dictionary | Glossary | SatoshisAndRands",
  description:
    "Learn crypto and tax terms with simple and advanced definitions. South African context for Bitcoin, Ethereum, DeFi, security, and SARS tax guidance.",
  alternates: { canonical: "https://satoshisandrands.com/learn/glossary" },
  openGraph: {
    title: "Crypto Dictionary | SatoshisAndRands",
    description:
      `Searchable glossary of ${glossaryTerms.length} crypto terms with simple, advanced, and South African context definitions.`,
    type: "website",
    url: "https://satoshisandrands.com/learn/glossary",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Crypto Dictionary",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crypto Dictionary | SatoshisAndRands",
    description:
      `Searchable glossary of ${glossaryTerms.length} crypto terms with SA context.`,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function GlossaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const base="https://satoshisandrands.com/learn/glossary";
  return <><JsonLd id="dictionary-jsonld" data={{"@context":"https://schema.org","@type":"DefinedTermSet","@id":`${base}#dictionary`,name:"Crypto Dictionary",url:base,inLanguage:"en-ZA",hasDefinedTerm:glossaryTerms.map(t=>({"@type":"DefinedTerm",name:t.term,description:t.simpleDefinition,termCode:t.id,url:`${base}?term=${t.id}`,inDefinedTermSet:`${base}#dictionary`}))}}/>{children}</>;

}
