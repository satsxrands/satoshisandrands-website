import { track } from "@vercel/analytics";
export function trackAction(action: "tool_start" | "tool_complete" | "lesson_click" | "outbound_share" | "kit_signup" | "kit_preorder", target: "cgt" | "classifier" | "carf" | "learn" | "share" | "kit") {
  if (typeof window === "undefined" || navigator.doNotTrack === "1") return;
  try { if (localStorage.getItem("satsxrands-analytics-opt-out") === "1") return; } catch { return; }
  const query=new URLSearchParams(window.location.search);
  const campaign=query.get("utm_campaign")==="coffee-x-crypto"?"coffee-x-crypto":undefined;
  const source=query.get("utm_source");
  track(action, { target,...(campaign?{campaign}:{}),...(["instagram","tiktok","x","facebook","youtube"].includes(source??"")?{source:source!}:{}) });
}

export function analyticsDisabled(){try{return navigator.doNotTrack==="1"||localStorage.getItem("satsxrands-analytics-opt-out")==="1";}catch{return true;}}
export const preferenceSubscribe=()=>()=>{};
