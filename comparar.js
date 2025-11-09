export function compararNum(a, b, c) {
    if (a > b && a > c) {
        if (b >= c) {
            console.log(`${a},${b},${c}`);
            console.log(`${c},${b},${a}`);
            return [a, b, c];

        } else {
            console.log(`${a},${c},${b}`);
            console.log(`${b},${c},${a}`);
            return [a, c, b];
        }
    } else if (b > a && b > c) {
        if (a >= c) {
            console.log(`${b},${a},${c}`);
            console.log(`${c},${a},${b}`);
            return [b, a, c];
        } else {
            console.log(`${b},${c},${a}`);
            console.log(`${a},${c},${b}`);
            return [b, c, a];
        }
    } else if (c > a && c > b) {
        if (a >= b) {
            console.log(`${c},${a},${b}`);
            console.log(`${b},${a},${c}`);
            return [c, a, b];
        } else {
            console.log(`${c},${b},${a}`);
            console.log(`${a},${b},${c}`);
            return [c, b, a];
        }
    } else {
        console.log("no valido");
        return 0;
    }
}

export function ordInv([...list]){
    return list.reverse();
}