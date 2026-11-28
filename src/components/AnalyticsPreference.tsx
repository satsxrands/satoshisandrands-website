"use client";
import {useSyncExternalStore} from "react";
import {analyticsDisabled,preferenceSubscribe} from "@/lib/analytics";
export function AnalyticsPreference(){
 const disabled=useSyncExternalStore(preferenceSubscribe,analyticsDisabled,()=>true);
 return <button onClick={()=>{try{localStorage.setItem("satsxrands-analytics-opt-out",disabled?"0":"1");window.location.reload();}catch{}}}>{disabled?"Enable anonymous analytics":"Disable anonymous analytics"}</button>;
}
