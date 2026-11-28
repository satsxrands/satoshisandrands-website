/** Link text nodes only; preserve attributes and existing links in trusted editorial HTML. */
export function linkTermsInHtml(html: string, terms: ReadonlyArray<{term:string;id:string}>): string {
  const sorted=[...terms].sort((a,b)=>b.term.length-a.term.length);
  if(!sorted.length)return html;
  const names=new Map(sorted.map(t=>[t.term.toLowerCase(),t.id]));
  const escape=(s:string)=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const pattern=new RegExp(`\\b(?:${sorted.map(t=>escape(t.term)).join("|")})\\b`,"gi");
  const tokens=html.split(/(<!--[\s\S]*?-->|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>)/g);
  const protectedTags=new Set(["a","script","style","code","pre"]);
  const depths=new Map<string,number>();
  return tokens.map(token=>{
    if(token.startsWith("<")){
      const tag=token.match(/^<(\/)?([a-zA-Z]+)/);
      if(tag&&protectedTags.has(tag[2].toLowerCase())){
        const name=tag[2].toLowerCase();depths.set(name,Math.max(0,(depths.get(name)??0)+(tag[1]?-1:1)));
      }
      return token;
    }
    if([...depths.values()].some(n=>n>0))return token;
    return token.replace(pattern,match=>`<a href="/learn/glossary?term=${encodeURIComponent(names.get(match.toLowerCase())!)}" class="glossary-link">${match}</a>`);
  }).join("");
}
