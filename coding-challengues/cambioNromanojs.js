/*Crea una funcion 
que convierta un numero romano a decimal*/

function romanoAEntero(romano) {
    //crear objeto nº romanos con su valores normales
    const tablaRomanos = {
        M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50,
      XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1
    };

    //VARIABLE PARA ALMAACENAR RESUKTADO

    let resultado = 0;

    //RECORRER Nº ROMANO LETRA A LETRA
    for (let i = 0; i < romano.length; i++) {
        //me aparece valor de cada letra
        //console.log(romano[i], tablaRomanos[romano[i]]);

        if (i === romano.length - 1 ||
            tablaRomanos[romano[i + 1]] <= tablaRomanos[romano[i]]){
            resultado += tablaRomanos[romano[i]];


            }else 
                resultado -=tablaRomanos[romano[i]];



    }

    return resultado;

}



console.log (romanoAEntero ("XIV"))  //14
console.log(romanoAEntero ("CXX"))  //120

