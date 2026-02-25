//crear funcion a la cual le pase un array de numeros y 
// un numero que sera el resultado de la
//  suma de dos de los valores

function sumarDos(numeros, resultado) {
    let parejas = []; // Aquí guardaremos todas las que encontremos
    let vistos = [];  // Historial para no repetir
    // recorrer array numeros
    for (let i = 0; i < numeros.length; i++) {

        //calculo para sacar 2º numero para devolver
        let primerNumero = numeros[i];
        let segundoNumero = resultado - numeros[i];

        //comporbar si existe un 2º numeor ene l array qeu sumado
        //al actual sea igual al esperado y comporbar tambien que la variable
        //segundo nº es distinta al nº actual qeu se recorre
        if (numeros.includes(segundoNumero) && segundoNumero != primerNumero) {
            if (!vistos.includes(segundoNumero)) {
                parejas.push([primerNumero, segundoNumero]);
                vistos.push(primerNumero);
            }
        }
    }
        return parejas;

        //devolver array con el nº actual y el 2º numero calculado
    }
    console.log(sumarDos([6, 4, 2, 8], 10));