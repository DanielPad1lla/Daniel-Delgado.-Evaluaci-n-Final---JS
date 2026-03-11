// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

let grades = [5, 6, 9, 10, 9, 7];
let teachers = ["Jonathan", "Yessenia", "Carlos", "Kimberly"];
let subjects = ["Inglés", "Matemáticas", "Informática", "Ciencias"];

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

let userInput = document.getElementById("gradeInput");
let output = document.getElementById("output");
let showGrades = document.getElementById("showGradesBtn");
let average = document.getElementById("averageBtn");
let searchGrades = document.getElementById("searchGradeBtn");
let teachersBtn = document.getElementById("teachersBtn");
let highestScore = document.getElementById("bestGradeBtn");

//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

showGrades.onclick = function(){
    output.innerHTML = " ";

    for(let i = 0; i <= grades.length; i++){
        let studentsGrades = document.createElement("div");
        output.appendChild(studentsGrades);
        output.textContent = studentsGrades;
    }

}



//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

average.onclick = function(){
    output.innerHTML = " ";
    let total = 0;
    let contadorSuma = 0;
    while (grades <= grades.length) {   
        contadorSuma = [grades]

    }
}


//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

searchGrades.onclick = function(){
    output.innerHTML = " ";

    userInput.value;
    found = false;

    if (userInput === grades.length) {
        found = true;
        output.textContent = "Grade found";
    } else {
        output.textContent = "Grade not found";
    }
}

//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

teachersBtn.onclick = function(){
    output.innerHTML = " "; 
    for(let i = 0; i <= [teachers] && [subjects]; i++){
        output.textContent = [teachers] + " - " + [subjects];
    }
}

//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

highestScore.onclick = function(){
    output.innerHTML = " ";
    highest = grades[0];
    
}

