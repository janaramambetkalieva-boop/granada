import {useCallback, useEffect, useState} from 'react';
import {Cloud, CloudRain, CloudSun, Droplets, RefreshCw, Sun, Wind, ChevronDown, ChevronUp} from 'lucide-react';
import {HOTEL_INFO, Locale} from '../data/hotelData';
import {TranslationSchema} from '../i18n/translations';

interface WeatherDay {
  date: string;
  maxTemp: number;
  minTemp: number;
  conditionType: string;
  description: string;
}

interface WeatherState {
  tempC: number;
  feelsLikeC: number;
  humidity: number;
  windKmh: number;
  uvIndex: number | null;
  conditionType: string;
  description: string;
  forecast: WeatherDay[];
  source: 'google' | 'open-meteo';
}

interface WeatherWidgetProps {
  locale: Locale;
  t: TranslationSchema['weather'];
  apiKey: string;
}

function mapWmoCodeToCondition(code: number, locale: Locale): {type: string; desc: string} {
  const labels: Record<string, Record<Locale, string>> = {
    CLEAR: {ru: 'Ясно', en: 'Sunny', de: 'Sonnig', tr: 'Açık'},
    PARTLY_CLOUDY: {
      ru: 'Переменная облачность',
      en: 'Partly Cloudy',
      de: 'Leicht bewölkt',
      tr: 'Parçalı Bulutlu',
    },
    CLOUDY: {ru: 'Облачно', en: 'Cloudy', de: 'Bewölkt', tr: 'Bulutlu'},
    RAIN: {ru: 'Дождь', en: 'Rain', de: 'Regen', tr: 'Yağmurlu'},
  };
  if (code === 0) return {type: 'CLEAR', desc: labels.CLEAR[locale]};
  if (code <= 2) return {type: 'PARTLY_CLOUDY', desc: labels.PARTLY_CLOUDY[locale]};
  if (code === 3 || (code >= 45 && code <= 48)) return {type: 'CLOUDY', desc: labels.CLOUDY[locale]};
  return {type: 'RAIN', desc: labels.RAIN[locale]};
}

function WeatherIcon({type, className = 'w-5 h-5'}: {type: string; className?: string}) {
  const upper = type.toUpperCase();
  if (upper.includes('RAIN') || upper.includes('SHOWER') || upper.includes('STORM')) {
    return <CloudRain className={className} aria-hidden="true" />;
  }
  if (upper.includes('PARTLY')) {
    return <CloudSun className={className} aria-hidden="true" />;
  }
  if (upper.includes('CLOUD') || upper.includes('OVERCAST')) {
    return <Cloud className={className} aria-hidden="true" />;
  }
  return <Sun className={className} aria-hidden="true" />;
}

export function WeatherWidget({locale, t, apiKey}: WeatherWidgetProps) {
  const [weather, setWeather] = useState<WeatherState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const loadWeather = useCallback(async () => {
    setLoading(true);
    setError(false);

    const {lat, lng} = HOTEL_INFO.coordinates;

    // Primary: Google Maps Platform Weather API (with required solution header)
    if (apiKey) {
      try {
        const currentUrl = new URL('https://weather.googleapis.com/v1/currentConditions:lookup');
        currentUrl.searchParams.set('key', apiKey);
        currentUrl.searchParams.set('location.latitude', String(lat));
        currentUrl.searchParams.set('location.longitude', String(lng));
        currentUrl.searchParams.set('unitsSystem', 'METRIC');

        const forecastUrl = new URL('https://weather.googleapis.com/v1/forecast/days:lookup');
        forecastUrl.searchParams.set('key', apiKey);
        forecastUrl.searchParams.set('location.latitude', String(lat));
        forecastUrl.searchParams.set('location.longitude', String(lng));
        forecastUrl.searchParams.set('days', '5');
        forecastUrl.searchParams.set('pageSize', '5');

        const headers = {'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio'};
        const [curRes, fcRes] = await Promise.all([
          fetch(currentUrl.toString(), {method: 'GET', headers}),
          fetch(forecastUrl.toString(), {method: 'GET', headers}),
        ]);

        if (curRes.status === 429 || fcRes.status === 429) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }

        const curJson = await curRes.json().catch(() => null);
        const fcJson = await fcRes.json().catch(() => null);

        if (
          curJson?.error?.status === 'RESOURCE_EXHAUSTED' ||
          fcJson?.error?.status === 'RESOURCE_EXHAUSTED'
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }

        if (curRes.ok && curJson && curJson.temperature) {
          const days: WeatherDay[] = Array.isArray(fcJson?.forecastDays)
            ? fcJson.forecastDays.slice(0, 5).map((d: Record<string, unknown>) => {
                const displayDate = d.displayDate as {year: number; month: number; day: number} | undefined;
                const isoDate = displayDate
                  ? `${displayDate.year}-${String(displayDate.month).padStart(2, '0')}-${String(displayDate.day).padStart(2, '0')}`
                  : '';
                const daytime = d.daytimeForecast as
                  | {weatherCondition?: {type?: string; description?: {text?: string}}}
                  | undefined;
                const maxT = d.maxTemperature as {degrees?: number} | undefined;
                const minT = d.minTemperature as {degrees?: number} | undefined;
                return {
                  date: isoDate,
                  maxTemp: Math.round(maxT?.degrees ?? 20),
                  minTemp: Math.round(minT?.degrees ?? 12),
                  conditionType: daytime?.weatherCondition?.type || 'CLEAR',
                  description: daytime?.weatherCondition?.description?.text || '',
                };
              })
            : [];

          setWeather({
            tempC: Math.round(curJson.temperature.degrees),
            feelsLikeC: Math.round(curJson.feelsLikeTemperature?.degrees ?? curJson.temperature.degrees),
            humidity: Math.round(curJson.relativeHumidity ?? 55),
            windKmh: Math.round(curJson.wind?.speed?.value ?? 10),
            uvIndex: typeof curJson.uvIndex === 'number' ? curJson.uvIndex : null,
            conditionType: curJson.weatherCondition?.type || 'CLEAR',
            description: curJson.weatherCondition?.description?.text || '',
            forecast: days,
            source: 'google',
          });
          setLoading(false);
          return;
        }
      } catch {
        // Proceed to Open-Meteo meteorological fallback if Google Weather SKU is not enabled
      }
    }

    // Fallback: Live Open-Meteo forecast for exact Okurcalar coordinates
    try {
      const omUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FIstanbul&forecast_days=5`;
      const res = await fetch(omUrl);
      if (!res.ok) throw new Error('Open-Meteo unavailable');
      const data = await res.json();
      const mapped = mapWmoCodeToCondition(Number(data.current?.weather_code ?? 0), locale);
      const dailyDates: string[] = data.daily?.time || [];
      const forecast: WeatherDay[] = dailyDates.slice(0, 5).map((dateStr, idx) => {
        const dayMapped = mapWmoCodeToCondition(Number(data.daily?.weather_code?.[idx] ?? 0), locale);
        return {
          date: dateStr,
          maxTemp: Math.round(Number(data.daily?.temperature_2m_max?.[idx] ?? 20)),
          minTemp: Math.round(Number(data.daily?.temperature_2m_min?.[idx] ?? 12)),
          conditionType: dayMapped.type,
          description: dayMapped.desc,
        };
      });

      setWeather({
        tempC: Math.round(Number(data.current?.temperature_2m ?? 22)),
        feelsLikeC: Math.round(Number(data.current?.apparent_temperature ?? 22)),
        humidity: Math.round(Number(data.current?.relative_humidity_2m ?? 58)),
        windKmh: Math.round(Number(data.current?.wind_speed_10m ?? 11)),
        uvIndex: null,
        conditionType: mapped.type,
        description: mapped.desc,
        forecast,
        source: 'open-meteo',
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [apiKey, locale]);

  useEffect(() => {
    void loadWeather();
  }, [loadWeather]);

  const formatDayLabel = (isoDate: string) => {
    if (!isoDate) return '';
    const d = new Date(`${isoDate}T12:00:00`);
    const intlLocale =
      locale === 'ru' ? 'ru-RU' : locale === 'de' ? 'de-DE' : locale === 'tr' ? 'tr-TR' : 'en-US';
    return d.toLocaleDateString(intlLocale, {weekday: 'short', day: 'numeric'});
  };

  return (
    <div className="bg-[#111C24]/85 backdrop-blur-md border border-white/15 rounded-xl text-white p-4 sm:p-5 w-full max-w-md">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-stone-300 tracking-wide">{t.location}</p>
          <p className="text-sm font-medium text-white mt-0.5">{t.title}</p>
        </div>

        {loading ? (
          <div className="flex items-center gap-2 text-xs text-stone-300">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#D4B47C]" aria-hidden="true" />
            <span>{t.loading}</span>
          </div>
        ) : error || !weather ? (
          <button
            type="button"
            onClick={() => void loadWeather()}
            className="inline-flex items-center gap-1.5 text-xs text-[#D4B47C] hover:text-white transition-colors px-2.5 py-1.5 rounded-lg border border-white/15 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.retry}</span>
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <WeatherIcon type={weather.conditionType} className="w-7 h-7 text-[#D4B47C]" />
            <div className="text-right tabular-nums">
              <div className="text-2xl font-semibold leading-none">{weather.tempC}°C</div>
              <div className="text-xs text-stone-300 mt-1">{weather.description}</div>
            </div>
          </div>
        )}
      </div>

      {weather && !loading && !error && (
        <>
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-300 tabular-nums">
            <div className="flex items-center gap-3 flex-wrap">
              <span>
                {t.feelsLike}: <strong className="text-white font-medium">{weather.feelsLikeC}°C</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-[#7AC4CC]" aria-hidden="true" />
                {weather.humidity}%
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-stone-300" aria-hidden="true" />
                {weather.windKmh} km/h
              </span>
              {weather.uvIndex !== null && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>UV {weather.uvIndex}</span>
                </>
              )}
            </div>

            {weather.forecast.length > 0 && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#D4B47C] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.forecast}</span>
                {expanded ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>

          {expanded && weather.forecast.length > 0 && (
            <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-5 gap-2 text-center tabular-nums">
              {weather.forecast.map((day) => (
                <div key={day.date} className="bg-white/5 rounded-lg py-2 px-1">
                  <div className="text-[11px] text-stone-300 capitalize truncate">
                    {formatDayLabel(day.date)}
                  </div>
                  <div className="my-1.5 flex justify-center">
                    <WeatherIcon type={day.conditionType} className="w-4 h-4 text-[#D4B47C]" />
                  </div>
                  <div className="text-xs font-medium text-white">
                    {day.maxTemp}° <span className="text-stone-400 font-normal">{day.minTemp}°</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
