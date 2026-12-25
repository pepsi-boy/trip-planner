import { describe, it, expect, vi, afterEach } from 'vitest';
import { getGroupWeather } from '../src/providers/weather/group';
import { typicalWeather } from '../src/providers/weather/typical';
import type { WeatherProvider } from '../src/providers/interfaces';

const destinations = [
  { iata: 'MIA', lat: 25.8, lon: -80.3 },
  { iata: 'DEN', lat: 39.9, lon: -104.7 },
];

afterEach(() => vi.restoreAllMocks());

describe('getGroupWeather', () => {
  it('uses live temperatures when every lookup succeeds', async () => {
    const live: WeatherProvider = {
      getWeather: async destination => ({ destination, temperatureF: 50 }),
    };
    expect(await getGroupWeather(live, destinations, '2027-01-03')).toEqual({
      source: 'live',
      temperatures: { MIA: 50, DEN: 50 },
    });
  });

  it('uses typical temperatures for every city when one live lookup fails', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const live: WeatherProvider = {
      getWeather: async destination => {
        if (destination === 'DEN') throw new Error('open-meteo 429');
        return { destination, temperatureF: 50 };
      },
    };
    expect(await getGroupWeather(live, destinations, '2027-07-15')).toEqual({
      source: 'typical',
      temperatures: { MIA: 84.1, DEN: 75.1 },
    });
  });
});

describe('typicalWeather', () => {
  it('covers every seeded destination in every month', () => {
    for (const iata of ['SFO', 'MIA', 'CDG', 'NRT', 'LHR', 'CUN', 'DEN', 'ORD', 'LAS', 'BCN']) {
      for (let month = 1; month <= 12; month++) {
        const date = `2027-${String(month).padStart(2, '0')}-01`;
        expect(typicalWeather(iata, date).temperatureF).toBeGreaterThan(0);
      }
    }
  });
});
