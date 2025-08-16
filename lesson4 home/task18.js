function task18() {
    let asosiySumma = parseFloat(prompt("Asosiy summani kiriting (so'm):"));
    let foizStavkasi = parseFloat(prompt("Foiz stavkasini kiriting (%):"));
    let yil = parseInt(prompt("Yillarni kiriting:"));
    let natija = asosiySumma * (1 + (foizStavkasi / 100) * yil);
    alert("Natija: " + natija + " so'm");
}

task18();