//1. Tipos de Variables (var, let, const)
//Ejercicio 1.1

var nombre = ("Hanna");
console.log(nombre)
nombre = ("Laura");
console.log(nombre)

//Ejercicio 1.2 

const nombreConst = "Hanna"
console.log(nombreConst)
//nombre = ("Laura"); const no permite reasignarle el valor 
//console.log(nombre)

//Ejercicio 1.3

// if (false) {
//let edad = 20;
//}
//console.log(edad); La variable declarada con let solo existe y es visible dentro del bloque de código donde fue definida, en este caso el if.

//2. Tipos de Datos (Primitivos y Complejos)
//Ejercicio 2.1

let texto = "Hola";          // string
let numero = 42;             // number
let esVerdad = true;         // boolean
let vacio = null;            // null
let noDefinido;              // undefined

console.log(typeof texto);      
console.log(typeof numero);     
console.log(typeof esVerdad);  
console.log(typeof vacio);      
console.log(typeof noDefinido); 

//Ejercicio 2.2

let persona = { nombre: "Ana", edad: 25 };
let hobbies = ["leer", "bailar", "cantar"];

console.log(typeof persona); // "object"
console.log(typeof hobbies); // "object" 

//3. Conversión de Tipos (Implícita y Explícita)
//Ejercicio 3.1 (Implícita)

let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2); // "105" (se convierte en string>concatenación)
console.log(numero1 * numero2); // 50 (se convierte en number>multiplicación)

//Ejercicio 3.2 (Explícita)

console.log(String(25));      // "25"
console.log(Number("100"));   // 100
console.log(Boolean(""));     // false
console.log(Boolean("hola")); // true

//4. Operadores, Condicionales, Ciclos y Excepciones
//Ejercicio 4.1

console.log(10 === "10"); // false (compara tipo y valor)
console.log(10 == "10");  // true  (compara solo valor, convierte tipo)

//Ejercicio 4.2

let numeroo = 7;

if (numeroo % 2 === 0) {
  console.log("Es par");
} else {
  console.log("Es impar"); // se ejecuta
}

//Ejercicio 4.3

for (let i = 1; i <= 5; i++) {
  console.log(i);
}

//Ejercicio 4.4

try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ups, algo salió mal: " + error.message);
}

//5. Funciones y Arrow Functions

//Ejercicio 5.1

function multiplicar(a, b) {
  return a * b;
}
console.log(multiplicar(3, 4)); // 12

//Ejercicio 5.2

const multiplicarArrow = (a, b) => a * b;
console.log(multiplicarArrow(5, 6)); // 30

//Ejercicio 5.3

const saludar = () => "¡Hola a todos!";
console.log(saludar()); 

//6. Scope y Contextos
//Ejercicio 6.1

let globalVar = "Soy global";

function miFuncion() {
  let localVar = "Soy local";
  console.log(globalVar); // funciona
  console.log(localVar);  // funciona
}

miFuncion();
console.log(globalVar); // funciona
//console.log(localVar);  ERROR, solo existe dentro de la función

//Ejercicio 6.2

let coche = {
  marca: "Toyota",
  mostrarMarca: function() {
    console.log("La marca es " + this.marca);
  }
};

coche.mostrarMarca(); 

//7. Arrays
//Ejercicio 7.1 (Mutables)

let frutas = ["Manzana", "Banana"];
console.log(frutas);

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas); 

//Ejercicio 7.2 (Inmutables)

let numeros = [1, 2, 3];

let multiplicados = numeros.map(n => n * 2);
console.log(multiplicados); 

let filtrados = numeros.filter(n => n > 1);
console.log(filtrados); 

//Ejercicio 7.3 (Iteración)

frutas.forEach(f => console.log(f));

console.log(frutas.find(f => f === "Banana")); 
console.log(frutas.findIndex(f => f === "Manzana")); 

//8. Objetos y Clases
//Ejercicio 8.1 (Métodos en Objetos)

let libro = {
  titulo: "1984",
  autor: "George Orwell",
  mostrarInfo: function() {
    console.log(`${this.titulo} por ${this.autor}`);
  }
};

libro.mostrarInfo(); 

//Ejercicio 8.2 (Clases)

class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return `Hola, soy ${this.nombre}`;
  }
}

let animalito = new Animal("Luna");
console.log(animalito.saludar()); 

//Ejercicio 8.3 (Herencia de Clases)

class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}

let miPerro = new Perro("Rocky", "Labrador");
console.log(miPerro.saludar()); 
console.log("Raza: " + miPerro.raza); 
















