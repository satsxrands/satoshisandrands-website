"use client";
import Link from "next/link";
import { useState } from "react";
const links=[["/","Home"],["/learn","Learn"],["/series/coffee-x-crypto","Coffee × Crypto"],["/tax-tools","Tax tools"],["/market","Market"],["/news","News"],["/blog","Guides"],["/about","About"]];
export default function MobileMenu(){
 const [open,setOpen]=useState(false);
 return <div className="site-mobile-nav" onKeyDown={e=>{if(e.key==="Escape"){setOpen(false);e.currentTarget.querySelector('button')?.focus();}}}>
 <button aria-expanded={open} aria-controls="mobile-site-links" onClick={()=>setOpen(!open)}>Menu {open?"−":"+"}</button>
 {open&&<nav id="mobile-site-links" aria-label="Site navigation">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}</nav>}
 </div>;
}
