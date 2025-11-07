import prompt from "prompt-sync";

const input = prompt();

let n1 = parseInt(input("Ingresa el primer numero"));
let n2 = parseInt(input("Ingresa el sugundo numero"));
let n3 = parseInt(input("Ingresa el primer numero"));

if(n1 > n2 && n1 > n3){
    if(n2 >= n3){
        console.log(`${n1},${n2},${n3}`);
        console.log(`${n3},${n2},${n1}`);
    }else{
        console.log(`${n1},${n3},${n2}`);
        console.log(`${n2},${n3},${n1}`);
}
}else if(n2 > n1 && n2 > n3){
    if(n1 >= n3){
        console.log(`${n2},${n1},${n3}`);
        console.log(`${n3},${n1},${n2}`);
    }else{
        console.log(`${n2},${n3},${n1}`);
        console.log(`${n1},${n3},${n2}`);
    }
}else if(n3 > n1 && n3 > n2){
    if(n1 >= n2){
        console.log(`${n3},${n1},${n2}`);
        console.log(`${n2},${n1},${n3}`);
    }else{
        console.log(`${n3},${n2},${n1}`);
        console.log(`${n1},${n2},${n3}`);
    }
}else{
    console.log("no valido");
}