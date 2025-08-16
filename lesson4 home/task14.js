function task14(){
    let a = Number(prompt("1-sonni kiriting"))
    let b = Number(prompt("2-sonni kiriting"))

    if (a > b){
        alert(a + "soni" + b + 'sonidan katta')
    }
    else if (a < b){
        alert(a + "soni" + b + 'sonidan kichik')
    }
    else{
        alert(a+ "va" + b + "sonlari teng")
    }
}
task14();