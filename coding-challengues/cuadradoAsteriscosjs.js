/*/dibujar un cuadrado hueco con asteriscos
//ejejmplo cuadrado(4)
****
*     *
*     *
****
*/
function lado(numero) {
    let lado = "";

    for (let i = 0; i < numero; i++) {
        lado += "*";
    }
    return lado;
}
//console.log(lado(4))
//console.log(lado(4))


function cuadrado(numero) {
    let dibujo = lado(numero) + "\n";
    let contenido = "";
//filas
    for (let i = 2; i < numero; i++) {
        contenido = "*";
        //dibujo = contenido + "\n";
        for (let x = 2; x < numero; x++) {
            contenido += "";
        }
        contenido = "*";
        //añadir filas al dibujo
        dibujo += contenido + "\n";
    }

    //lado de abajo
    dibujo += lado(numero);


    return dibujo;


}
console.log(cuadrado(6))