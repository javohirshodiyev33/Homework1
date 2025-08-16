function task5(){
    let ball = parseInt(prompt("Ballingizni kiriting"))

    if (ball >= 60 && ball <= 69){
        alert("D")
    }
    else if(ball >=70 && ball <=79){
        alert("C")
    }
    else if(ball >= 80 && ball <= 89){
        alert("B")
    }
    else if(ball >= 90 && ball <= 100){
        alert("A")
    }
    else if (ball <= 59){
        alert("PAST:F")
    }
}
task5();