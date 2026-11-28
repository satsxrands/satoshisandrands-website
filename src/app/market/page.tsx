import MarketClient from "@/components/MarketClient";
import {getMarket} from "@/lib/market";
export const revalidate=60;
export default async function MarketPage(){let data=null;try{data=await getMarket();}catch{}return <MarketClient initialData={data}/>;}
