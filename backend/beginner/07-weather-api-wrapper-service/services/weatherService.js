import { env } from "../config/env.js";

export async function fetchWeather(city) {
  const baseUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(city)}`;
  const url = new URL(baseUrl);
  url.searchParams.set("unitGroup", "metric");
  url.searchParams.set("key", env.visualCrossingApiKey);

  const response = await fetch(url);

  if (!response.ok) {
    const error = new Error(`Visual Crossing returned ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  const firstDay = data?.days?.[0];

  if (
    typeof data?.resolvedAddress !== "string" ||
    !firstDay ||
    typeof firstDay.temp !== "number" ||
    typeof firstDay.conditions !== "string"
  ) {
    const error = new Error(
      "Visual Crossing returned an unexpected response shape",
    );
    error.status = 502;
    throw error;
  }

  const weatherData = {
    city: data.resolvedAddress,
    temperature: firstDay.temp,
    conditions: firstDay.conditions,
  };
  return weatherData;
}
