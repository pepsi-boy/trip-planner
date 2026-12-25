import type { WeatherQuote } from '../interfaces';

// Typical daily mean temperature (°F) per month, January first. Used when live weather
// is unavailable. 1991-2020 normals from each city's Wikipedia climate table, using the
// airport station where one was listed and a station in or near the city otherwise.
const MONTHLY_MEAN_F: Record<string, readonly number[]> = {
  SFO: [52.2, 54.2, 55.5, 56.4, 57.8, 59.7, 60.3, 61.7, 62.9, 62.1, 57.2, 52.5],
  MIA: [68.6, 70.7, 73.1, 76.7, 80.1, 82.8, 84.1, 84.2, 83.0, 80.1, 74.8, 71.2],
  CDG: [41.7, 42.8, 48.6, 54.0, 60.1, 65.8, 69.6, 69.4, 63.0, 55.8, 47.7, 42.6],
  NRT: [41.7, 43.0, 48.9, 57.7, 65.8, 71.4, 78.3, 80.4, 73.9, 64.4, 54.5, 45.9],
  LHR: [41.5, 42.1, 45.9, 50.2, 55.9, 61.2, 65.3, 64.8, 59.7, 53.4, 46.4, 42.1],
  CUN: [75.0, 76.1, 78.3, 81.1, 83.5, 84.4, 84.7, 84.9, 83.7, 81.3, 78.4, 75.9],
  DEN: [31.7, 32.7, 41.6, 47.8, 57.4, 68.2, 75.1, 72.9, 64.8, 51.1, 39.4, 31.2],
  ORD: [25.2, 28.8, 39.0, 49.7, 60.6, 70.6, 75.4, 73.8, 66.3, 54.0, 41.3, 30.5],
  LAS: [49.5, 53.5, 60.8, 67.7, 77.3, 87.6, 93.2, 91.7, 83.6, 70.4, 57.2, 48.2],
  BCN: [49.5, 50.4, 54.1, 58.1, 64.0, 71.1, 76.1, 77.2, 71.8, 64.9, 55.9, 50.7],
};

// departureDate is YYYY-MM-DD
export function typicalWeather(destination: string, departureDate: string): WeatherQuote {
  const month = Number(departureDate.slice(5, 7));
  const temperatureF = MONTHLY_MEAN_F[destination]?.[month - 1];
  if (temperatureF === undefined) {
    throw new Error(`no typical weather for ${destination} on ${departureDate}`);
  }
  return { destination, temperatureF };
}
