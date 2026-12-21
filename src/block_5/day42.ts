import { existsSync, readFileSync } from "fs";
import { Market } from '../week5/day34';

const OUTPUT_FILE = 'markets.json';

interface Snapshot {
    timestamp: string;
    count: number;
    markets: Market[];
}

function loadHistory(): Snapshot | null {
        if(!existsSync(OUTPUT_FILE)) return null;
    
        try {
            return JSON.parse(readFileSync(OUTPUT_FILE, "utf-8"));    
        } catch (error) {
            console.warn(`Cache file unreadable or corrupted, ignoring: ${error}`);
            return null;
        }
}

function sortedMarketsByVolume(){
    const data = loadHistory();
    console.log(`Before sorting:`);
    console.log(data?.markets.map(market => ({ question: market.question, volume: market.volumeNum })));
    if(!data) {
        console.log("No markets found in cache.");
        return;
    }

    data.markets.sort((a, b) => {
        if(a.volumeNum === null) return 1;
        if(b.volumeNum === null) return -1;
        return b.volumeNum - a.volumeNum;
    });

    console.log(`Markets sorted by volume:`);
    console.log(data.markets.map(market => ({ question: market.question, volume: market.volumeNum })));
}
sortedMarketsByVolume();