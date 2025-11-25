import React, { useState } from 'react';
import './TemperatureConverter.css';

// Вспомогательные функции для конвертации
function toCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

// Основная функция для попытки конвертации
function tryConvert(temperature, convert) {
  const input = parseFloat(temperature);
  if (Number.isNaN(input)) {
    return ''; // Возвращаем пустую строку, если ввод не число
  }
  const output = convert(input);
  const rounded = Math.round(output * 1000) / 1000; // Округление до 3 знаков
  return rounded.toString();
}

function TemperatureConverter() {
  const [temperature, setTemperature] = useState('');
  const [scale, setScale] = useState('c');

  // Обработчик изменения Цельсия
  const handleCelsiusChange = (value) => {
    setTemperature(value);
    setScale('c');
  };

  // Обработчик изменения Фаренгейта
  const handleFahrenheitChange = (value) => {
    setTemperature(value);
    setScale('f');
  };

  // Вычисление значений для полей ввода на основе текущего состояния
  const celsius = scale === 'f' ? tryConvert(temperature, toCelsius) : temperature;
  const fahrenheit = scale === 'c' ? tryConvert(temperature, toFahrenheit) : temperature;

  return (
    <div className="converter-container">
      <h1>Конвертер температур</h1>
      <div className="input-group">
        <label htmlFor="celsius">Цельсий (°C):</label>
        <input
          id="celsius"
          type="number"
          value={celsius}
          onChange={(e) => handleCelsiusChange(e.target.value)}
          placeholder="Введите температуру"
        />
      </div>
      <div className="input-group">
        <label htmlFor="fahrenheit">Фаренгейт (°F):</label>
        <input
          id="fahrenheit"
          type="number"
          value={fahrenheit}
          onChange={(e) => handleFahrenheitChange(e.target.value)}
          placeholder="Введите температуру"
        />
      </div>
      <div className="hint">
        <p>Введите значение в любом поле — второе обновится автоматически.</p>
      </div>
    </div>
  );
}

export default TemperatureConverter;