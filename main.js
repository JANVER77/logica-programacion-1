import { compararNum, ordInv } from "./comparar.js"

const order = [];

const form = document.getElementById("contador-form");
form.onsubmit = (e) =>{
    e.preventDefault();

    // capturo los 3 numero en los input:
    const n1 = parseInt(document.getElementById("n1").value);
    const n2 = parseInt(document.getElementById("n2").value);
    const n3 = parseInt(document.getElementById("n3").value);

    const numOrd = compararNum(n1, n2, n3);
    const numInv = ordInv(numOrd);

    const list =  document.getElementById("show-numbers");

    const liOrd = document.createElement("li");
    const liInv = document.createElement("li");

    liOrd.classList.add("item-num");
    liInv.classList.add("item-num");

    liOrd.textContent = numOrd.join(",");
    liInv.textContent = numInv.join(",");

    list.appendChild(liOrd);
    list.appendChild(liInv);
}






