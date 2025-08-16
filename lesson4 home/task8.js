function task8(C) {
    if (isNaN(C)) {
      return "son kiriting!";
    }
  
    let F = (C * 9/5) + 32;
    return `${C}°C = ${F}°F;`
  }
  
  let celsius = parseFloat(prompt("Celsius darajani kiriting:"));
  let natija = celsiusToFahrenheit(celsius);
  alert(natija);