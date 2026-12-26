import { getCachedWeather, cacheWeather } from "../services/cacheService.js";
import { fetchWeather } from "../services/weatherService.js";

export async function getWeather(req, res) {
  const city = req.query.city?.trim();
  if (!city) {
    return res.status(400).json({
      error: "City parameter is required",
    });
  }
  const cacheKey = city.toLowerCase();
  const cachedData = getCachedWeather(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }

  try {
    const weatherData = await fetchWeather(city);
    cacheWeather(cacheKey, weatherData);
    res.json(weatherData);
  } catch (error) {
    console.log("Something went wrong:", error.message);
    if (error.status === 404) {
      return res.status(404).json({
        error: `Weather data for ${city} not found`,
      });
    } else if (error.status === 429) {
      return res.status(429).json({
        error: "Rate limit exceeded. Please try again later.",
      });
    } else if (error.status === 401) {
      return res.status(502).json({
        error:
          "Weather service authentication failed. Please contact the API administrator.",
      });
    } else {
      return res.status(502).json({
        error: "Unable to retrieve weather data",
      });
    }
  }
}
