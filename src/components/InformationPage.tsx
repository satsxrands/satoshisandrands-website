import { PageIntro } from "@/components/brand/PageIntro";
import Link from "next/link";
export function InformationPage({title,children}:{title:string;children:React.ReactNode}){return <main className="information-page"><Link href="/">← Satoshis &amp; Rands</Link><PageIntro eyebrow="Satoshis & Rands / South Africa"><h1>{title}</h1></PageIntro>{children}</main>}
