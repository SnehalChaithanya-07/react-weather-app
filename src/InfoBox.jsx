import "./InfoBox.css";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

export default function InfoBox({ info }) {

  const RAIN_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain.jpg";
  const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100";
  const COLD_URL = "https://images.unsplash.com/photo-1709656897297-8d9c5acd07af";

  const isRain = info.weather.toLowerCase().includes("rain");
  const isHot = info.temp > 20;

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={isRain ? RAIN_URL : isHot ? HOT_URL : COLD_URL}
          />

          <CardContent>
            <Typography variant="h5">
              {info.city}
              {isRain ? <ThunderstormIcon /> : isHot ? <SunnyIcon /> : <AcUnitIcon />}
            </Typography>

            <Typography variant="body2">
              Weather: {info.weather}
            </Typography>

            <Typography variant="body2">
              Temperature: {info.temp}°C
            </Typography>

            <Typography variant="body2">
              Feels Like: {info.feelsLike}°C
            </Typography>

            <Typography variant="body2">
              Humidity: {info.humidity}%
            </Typography>

            <Typography variant="body2">
              Min: {info.tempMin}°C | Max: {info.tempMax}°C
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}