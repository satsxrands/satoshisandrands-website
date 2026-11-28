const CMC_KEY = process.env.CMC_API_KEY;
const SYMBOLS = "BTC,ETH,SOL,XRP,BNB";

export async function getMarket(){
 if(!CMC_KEY)throw new Error("Market provider unavailable");
    const [quotesRes, globalRes] = await Promise.all([
      fetch(
        `https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=${SYMBOLS}&convert=ZAR`,
        {
          headers: { "X-CMC_PRO_API_KEY": CMC_KEY! },
          next: { revalidate: 60 },
          signal: AbortSignal.timeout(8000),
        }
      ),
      fetch(
        `https://pro-api.coinmarketcap.com/v1/global-metrics/quotes/latest?convert=ZAR`,
        {
          headers: { "X-CMC_PRO_API_KEY": CMC_KEY! },
          next: { revalidate: 60 },
          signal: AbortSignal.timeout(8000),
        }
      ),
    ]);

    if(!quotesRes.ok||!globalRes.ok)throw new Error("Market provider unavailable");
    const [quotesData, globalData] = await Promise.all([
      quotesRes.json(),
      globalRes.json(),
    ]);

    const coins = SYMBOLS.split(",").map((sym) => {
      const info = quotesData.data[sym];
      const q = info.quote.ZAR;
      return {
        symbol: sym,
        name: info.name,
        price: q.price,
        change24h: q.percent_change_24h,
        change7d: q.percent_change_7d,
        marketCap: q.market_cap,
        volume24h: q.volume_24h,
      };
    });

    const gq = globalData.data.quote.ZAR;
    const global = {
      totalMarketCap: gq.total_market_cap,
      volume24h: gq.total_volume_24h,
      btcDominance: globalData.data.btc_dominance,
      activeCryptos: globalData.data.active_cryptocurrencies,
      marketCapChange24h: gq.total_market_cap_yesterday_percentage_change,
    };

    const updatedAt=quotesData.data.BTC.quote.ZAR.last_updated;
    if(!updatedAt||coins.some(c=>![c.price,c.change24h,c.change7d,c.marketCap,c.volume24h].every(Number.isFinite))||Object.values(global).some(v=>!Number.isFinite(v)))throw new Error("Invalid provider response");
    return {coins,global,updatedAt};
}
