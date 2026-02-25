//nos da una palabra y tenemmos qeu buscarla en una frae, 
// devolverlas tantas veces como aparezca, 
// deben ser parametros de una funcion


function coincidencias(frase, busqueda) {

    let texto_limpio = frase.toLowerCase().replace(/[!¡?¿,.:;_-]/gi, '');
    // Limpiamos también la palabra que buscamos
    let busqueda_limpia = busqueda.toLowerCase();
    let resultado = 0;
    // console.log (texto_limpio);
    if (texto_limpio.includes(busqueda_limpia)) {
        let palabras = texto_limpio.split(" ");
        let mapa = {};

        for (let palabra of palabras) {
            if (mapa[palabra]) {
                mapa[palabra]++;
            } else {
                mapa[palabra] = 1;
            }
        }

        resultado = mapa[busqueda_limpia] || 0;


    } else {
        resultado = 0;
    }
    return resultado;
}

console.log("numero de coincidencias en la frase:",
    coincidencias("Hola, que tal, soy juan juan", "soy"));

console.log("Prueba 2 (Juan con mayúscula):", coincidencias("Hola, que tal, soy juan juan", "Juan"));



