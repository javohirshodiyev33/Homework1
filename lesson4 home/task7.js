function task7(a) {
    if (isNaN(a) || a <= 0) {
      return "musbat son kiriting!";
    }
    let V = a ** 3;
    return `Kub tomoni: ${a}, Hajmi: ${V}`;
  }

  let tomon = parseFloat(prompt("Kub tomonini kiriting:"));
  let natija = kubHajmi(tomon);
  alert(natija);
 