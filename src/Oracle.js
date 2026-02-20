class FakeWeatherOracle {
  constructor() {
    this.data = {
      colombo: { rainfall_mm: 12, temperature_c: 28, drought: true },
      kandy: { rainfall_mm: 450, temperature_c: 24, drought: false },
    };
  }

  getWeather(city) {
    return this.data[city.toLowerCase()] || { rainfall_mm: 0, drought: false };
  }

  // Simulate updating data (in real life = Chainlink)
  update(city, rainfall, temp) {
    if (this.data[city.toLowerCase()]) {
      this.data[city.toLowerCase()] = {
        rainfall_mm: rainfall,
        temperature_c: temp,
        drought: rainfall < 50,
      };
    }
  }
}

module.exports = FakeWeatherOracle;
