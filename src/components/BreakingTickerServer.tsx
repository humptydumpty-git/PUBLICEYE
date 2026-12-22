import { getAllArticles, getBreaking } from "@/lib/news";
import BreakingTicker from "./BreakingTicker";

/** Server wrapper: fetches breaking/latest headlines and passes them
 *  to the client ticker. Falls back to bundled content via the news
 *  layer when Supabase is unavailable. */
export default async function BreakingTickerServer() {
  const [breaking, all] = await Promise.all([getBreaking(), getAllArticles()]);
  if (breaking.length === 0 && all.length === 0) return null;
  return <BreakingTicker breaking={breaking} latest={all.slice(0, 4)} />;
}
