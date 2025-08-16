function task12(){
    let yosh = Number(prompt("Yoshingizni kiriting:"))
    let tur = prompt("Avtomabil turini yozing.(Yuk yoki Yengil)")

    if (yosh >= 18 && tur.task12() === "Yengil"){
        alert("Siz yengil avtomabil boshqarishingiz mumkun")
    }
    else{
        alert("Sizga hali ruxsat yoq!")
    }
}
task12();