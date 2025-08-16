function task16() {
    const summa = +prompt("Xarid summasini kiriting: ");
  
    if (summa > 500000) {
      const chegirma = summa * 0.1;
      const tolov = summa - chegirma;
      console.log("Chegirma:", chegirma, "so'm");
      console.log("To'lov:", tolov, "so'm");
    } else {
      console.log("Chegirma qo'llanmaydi.");
      console.log("To'lov:", summa, "so'm");
    }
  }
  task16()