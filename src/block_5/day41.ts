import { existsSync, readFileSync, } from "fs";
import { Market  } from '../week5/day34';

const OUTPUT_FILE = 'markets.json';
const volumeThreshold = 20000000;
const liquidityThreshold = 10000;

interface Snapshot {
    timestamp: string;
    count: number;
    markets: Market[];
}

function loadHistory(): Snapshot | null{
    if(!existsSync(OUTPUT_FILE)) return null;

    try {
        return JSON.parse(readFileSync(OUTPUT_FILE, "utf-8"));    
    } catch (error) {
        console.warn(`Cache file unreadable or corrupted, ignoring: ${error}`);
        return null;
    }
}

function filterMarkets(){
    const data = loadHistory();
    if(!data) {
        console.log("No markets found in cache.");
        return;
    }
    const fillteredMarkets = data.markets.filter(market => market.volumeNum !== null && market.volumeNum >= volumeThreshold && market.liquidityNum !== null && market.liquidityNum >= liquidityThreshold);
    console.log(`Filtered Markets with volume >= ${volumeThreshold} and liquidity >= ${liquidityThreshold}: ${fillteredMarkets.length}`);
    console.log(fillteredMarkets);
}
filterMarkets();