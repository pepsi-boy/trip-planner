import type { WeatherProvider } from '../interfaces';
import { typicalWeather } from './typical';

export type WeatherSource = 'live' | 'typical';

export interface GroupWeather {
  source: WeatherSource;
  temperatures: Record<string, number>; // °F keyed by IATA code
}

// Live weather for every destination or, if any lookup fails, typical weather for all of
// them. Mixing the two would rank today's temperature in one city against a monthly
// average in another.
export async function getGroupWeather(
  live: WeatherProvider,
  destinations: { iata: string; lat: number; lon: number }[],
  departureDate: string,
): Promise<GroupWeather> {
  let source: WeatherSource = 'live';
  let quotes;
  try {
    quotes = await Promise.all(destinations.map(d => live.getWeather(d.iata, d.lat, d.lon)));
  } catch (err) {
    console.warn('live weather unavailable, using typical temperatures:', err);
    source = 'typical';
    quotes = destinations.map(d => typicalWeather(d.iata, departureDate));
  }
  return {
    source,
    temperatures: Object.fromEntries(quotes.map(q => [q.destination, q.temperatureF])),
  };
}
