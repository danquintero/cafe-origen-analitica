// MiniReto 7 · Cadena de métodos vs. una sola pasada
const { generarVentas } = require("./generador");
const { totalCiudadCadena, totalCiudadUnaPasada } = require("./analitica");

const datos = generarVentas(10000);

const cadena = totalCiudadCadena(datos, "Medellín");
const unaPasada = totalCiudadUnaPasada(datos, "Medellín");

let resultado = "DIFERENTE";
if (cadena === unaPasada) {
  resultado = "OK";
}

console.log("Cadena:     ", cadena);
console.log("Una pasada: ", unaPasada);
console.log("Resultado:  ", resultado);
