let counts = setInterval(updated,7);
let upto = 0;

function updated(){
    let count = document.getElementById('counter1');

    count.innerHTML = ++ upto + "+";


    if(upto === 1500){
        clearInterval(counts);
    }
}
let set1 = setInterval(update,7);
let upto1 = 0;

function update(){
    let coun = document.getElementById('counter2');

    coun.innerHTML = ++ upto1 + "+";


    if(upto1 === 750){
        clearInterval(set1);
    }
}


let set2 = setInterval(updatef,7);
let upto2 = 0;

function updatef(){
    let coun = document.getElementById('counter3');

    coun.innerHTML = ++ upto2 + "+";


    if(upto1 === 150){
        clearInterval(set2);
    }
}

let set3 = setInterval(updateg,7);
let upto3 = 0;

function updateg(){
    let coun = document.getElementById('counter4');

    coun.innerHTML = ++ upto3 + "+";


    if(upto3 === 75){
        clearInterval(set3);
    }
}


