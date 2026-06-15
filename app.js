console.log("Hola mundo");

const nombre = "Marina";
const edad = "20";
let altura = 1.75;

console.log(edad);
//edad = 25; //No se altera porque es const

console.log(edad);

const resultado = edad + altura;
console.log(resultado);

//OBJETOS
const mascota = {
    nombre: "Firu",
    edad : "2",
    raza: "Yorkie",
    peso: 21,
    altura: 0.5,
    imc: 0,
    vacunas: null

}

const mascota2 = {
    nombre: "Chuleta",
    edad : "2",
    raza: "Labrador",
    peso: 21,
    altura: 0.5,
    imc: 0,
    vacunas: null,
    pedigri: null

}

//Identificador/objeto
mascota.imc = mascota.altura*mascota.peso;
console.log(mascota);

console.log(mascota.pedigri);

if(mascota.pedigri){
    console.log("La mascota tiene pedigri");
} else{
    console.log("La mascota no tiene pedigri");
}


//FUNCIONES
const saludar = () => {
   console.log("Hola, bienvenido");
   const edad = 20;
   const alturaX = 200;
   const resultado = edad + alturaX;
   console.log(resultado);
   return resultado;

}

const result = saludar();
console.log("El resultado de la función es : " + result);


//FUNCION + ARGUMENTO
const sumar = (num1,num2) => {
    console.log("El número 1 es: " + num1);
    console.log("El número 2 es: " + num2);
    return num1 + num2;
}

const resultSuma = sumar(15);
console.log("El resultado de la suma es: " + resultSuma);



//FUNCION + OBJETO + ATRIBUTO
const objetoX = {
    nombre : "ConejoX",
    descripcion : "Este es un ejemplo"

}

const imprimirObjeto = (unObjeto) => {
    console.log("El nombre es: " + unObjeto.nombre);
    unObjeto.impreso = true;
}

imprimirObjeto(objetoX);
console.log(objetoX);


//ARREGLOS/ARRAYS
const numeros = [1,2,3,4,5];
const personajes = [
    {
        nombre: "Mario",
        nivelPoder: 100,
        nivelVida : 100,
        habilidades : ["Saltar", "Correr", "Golpear"]
    },
    
    {
        nombre: "Peach",
        nivelPoder: 85,
        nivelVida : 50,
        habilidades : ["Saltar", "Correr", "Golpear"]
    },

    {
        nombre: "Bowser",
        nivelPoder: 78,
        nivelVida : 95,
        habilidades : ["Saltar", "Correr", "Golpear"]
    }

];

personajes.forEach(
    (personajesX) => {
        console.log(personajesX.nombre);
    }
);

const listaTransformada = personajes.map(
    (personajesX) => {
        console.log(personajesX.nombre);
        const nuevoPersonaje = {
            nombre: personajesX.nombre,
            score: personajesX.nivelPoder * personajesX.nivelVida
        }

        return nuevoPersonaje;
    }
);

console.log(listaTransformada);

