import { glossaryTerms } from "@/content/learn/glossary";
import { linkTermsInHtml } from "./linkTermsInHtml";
export function linkGlossaryTerms(html: string): string {return linkTermsInHtml(html,glossaryTerms);}
export function getTermIdByName(name: string): string | undefined {
 return glossaryTerms.find(t=>t.term.toLowerCase()===name.toLowerCase())?.id;
}
