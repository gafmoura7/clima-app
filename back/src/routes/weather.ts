import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

router.get('/:city', async (req: Request, res: Response) => {
  const { city } = req.params;
  const apiKey = process.env.OPENWEATHER_API_KEY;

  console.log('API KEY:', process.env.OPENWEATHER_API_KEY);

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: apiKey,
          units: 'metric',
          lang: 'pt_br'
        }
      }
    );

    const { name, main, weather, wind } = response.data;

    res.json({
      city: name,
      temperature: main.temp,
      feels_like: main.feels_like,
      humidity: main.humidity,
      description: weather[0].description,
      wind_speed: wind.speed
    });

  } catch (error) {
    res.status(404).json({ error: 'Cidade não encontrada' });
  }
});

export default router;