//? Pido numero con prompt y lo guardo en variable
let numero1 = Number(prompt("Ingrese el primer número (solo se permiten valores numéricos):"));
let numero2 = Number(prompt("Ingrese el segundo número (solo se permiten valores numéricos):"));
let numero3 = Number(prompt("Ingrese el tercer número (solo se permiten valores numéricos):"));

console.log("Número 1:", numero1);
console.log("Número 2:", numero2);
console.log("Número 3:", numero3);


let mayor;
let medio;
let menor;

//? Validando si los datos son iguales o repetidos
if (numero1 === numero2 && numero2 === numero3) {
    console.log("Los tres números son iguales.");
} else if (numero1 === numero2 || numero1 === numero3 || numero2 === numero3) {
    console.log("Hay números repetidos.");
}

//? Identificando el numero mayor, el numero de en medio y el numero menor
if (numero1 >= numero2 && numero1 >= numero3) {
    mayor = numero1;
    if (numero2 >= numero3) {
        medio = numero2;
        menor = numero3;
    } else {
        medio = numero3;
        menor = numero2;
    }
} else if (numero2 >= numero1 && numero2 >= numero3) {
    mayor = numero2;
    if (numero1 >= numero3) {
        medio = numero1;
        menor = numero3;
    } else {
        medio = numero3;
        menor = numero1;
    }
} else {
    mayor = numero3;
    if (numero1 >= numero2) {
        medio = numero1;
        menor = numero2;
    } else {
        medio = numero2;
        menor = numero1;
    }
}

//? Mi console.log para mostrar el resultado de mayor a menor y de menor a mayor
console.log("De mayor a menor: " + mayor + ", " + medio + ", " + menor);
console.log("De menor a mayor: " + menor + ", " + medio + ", " + mayor);
