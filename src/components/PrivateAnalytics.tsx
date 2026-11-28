"use client";
import { Analytics } from "@vercel/analytics/next";
import { useSyncExternalStore } from "react";
import {analyticsDisabled,preferenceSubscribe} from "@/lib/analytics";
export function PrivateAnalytics(){
 const disabled=useSyncExternalStore(preferenceSubscribe,analyticsDisabled,()=>true);
 return disabled?null:<Analytics beforeSend={event=>{
  if(analyticsDisabled())return null;
  const url=new URL(event.url);url.search="";url.hash="";return {...event,url:url.toString()};
 }}/>;
}
