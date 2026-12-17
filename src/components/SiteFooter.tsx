"use client";
import {usePathname} from "next/navigation";
import Link from "next/link";
export function SiteFooter({global=false}:{global?:boolean}) {
 const path=usePathname();if(global&&path.startsWith("/tax-tools"))return null;
 return <footer className="site-footer"><p>Satoshis &amp; Rands · Crypto education for South Africa.</p><nav aria-label="Publisher information">{["about","contact","privacy","terms","methodology"].map(p=><Link key={p} href={`/${p}`}>{p[0].toUpperCase()+p.slice(1)}</Link>)}<Link href="/series/coffee-x-crypto">Coffee × Crypto</Link></nav><p>Educational tools and articles. Tax treatment depends on your circumstances.</p></footer>;
}
