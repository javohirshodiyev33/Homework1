function task10(){
    let neT = +(prompt("Internit tezligini kiriting"))

    if (neT < 50){
        alert("Internet sekin.")

    }
    else if (neT >=51 && neT <= 99){
        alert("Internet urtacha.")
    }
    else if(neT >= 100)
        alert("Internet juda tez.")
}
task10();