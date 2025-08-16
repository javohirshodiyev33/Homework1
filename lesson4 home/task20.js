function task20() {
    let num1 = parseFloat(prompt("Birinchi sonni kiriting:"));
    let num2 = parseFloat(prompt("Ikkinchi sonni kiriting:"));
    let num3 = parseFloat(prompt("Uchinchi sonni kiriting:"));

    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        alert(" faqat raqam kiriting!");
        return;
    }

    let max = Math.max(num1, num2, num3);
    alert("Eng katta son: " + max);
}

task20()