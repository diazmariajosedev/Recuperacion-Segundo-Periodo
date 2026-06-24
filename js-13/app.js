//Buscador de alumnos- Ejercicio 13
let alumnos = [
    { nombre: "Juan", nota: 5 },
    { nombre: "Maria", nota: 9 },
    { nombre: "Pedro", nota: 7 }
];

let aprobado = alumnos.find(alumno => alumno.nota >= 6);

console.log(aprobado);