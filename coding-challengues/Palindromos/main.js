/*function esPalindromo(palabra) {
  // 1. Convertimos la palabra en un array, le damos la vuelta y la volvemos a unir
  let invertida = palabra.split("").reverse().join("");

  // 2. Comparamos la palabra original con la invertida
  return (invertida === palabra);

}
  console.log(esPalindromo("ana"));
  console.log(esPalindromo("Raul"));*/

  function esPalindromo(palabra){
//dividir la cadena en un array de letras
let letras=[];
for (let i = 0; i< palabra.length; i++){
letras.push(palabra[i]);
}

//invertir array con bucle
let letrasInvertidas =[];
for (let i = letras.length-1; i >=0; i--){
  letrasInvertidas.push(letras[i]);

}

//unir todas las partes del array y guardar resultado en variable
let palabraInvertida="";
for (let i =0; i<letrasInvertidas.length; i++){
palabraInvertida += letrasInvertidas[i];

}
//devolver array
return (palabra ===  palabraInvertida);
  }
console.log(esPalindromo("Victor"));
  console.log(esPalindromo("oso"));
