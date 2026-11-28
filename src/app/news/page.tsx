import NewsClient from "@/components/NewsClient";
import {getNews} from "@/lib/news";
export const revalidate=900;
export default async function NewsPage(){let data=null;try{data=await getNews();}catch{}return <NewsClient initialData={data}/>;}
