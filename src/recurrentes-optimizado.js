// MiniReto 9 · Verificar y medir las 3 versiones de clientes recurrentes
const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const {
  clientesRecurrentes, clientesRecurrentesSet, clientesRecurrentesMap,
} = require("./analitica");

// Ordena una copia para comparar sin importar el orden: "C1,C10,C2..."
function ordenados(lista) {
  return [...lista].sort().join(",");
}

function verificar(nombre, datos) {
  const original = ordenados(clientesRecurrentes(datos));
  const conSet = ordenados(clientesRecurrentesSet(datos));
  const conMap = ordenados(clientesRecurrentesMap(datos));

  let resultado = "DIFERENTE";
  if (original === conSet && conSet === conMap) {
    resultado = "OK";
  }
  console.log(`${resultado} - ${nombre}`);
}

// 1. Verificación
console.log("Día 1 (Set):", clientesRecurrentesSet(ventas)); // C01, C02, C03
verificar("datos del Día 1", ventas);
verificar("5.000 ventas generadas", generarVentas(5000));

// 2. Medición
function medir(nombre, funcion, datos) {
  console.time(nombre);
  funcion(datos);
  console.timeEnd(nombre);
}

for (const n of [1000, 10000, 100000]) {
  const datos = generarVentas(n);
  console.log(`\n--- n = ${n.toLocaleString("es-CO")} ---`);
  if (n <= 10000) {
    medir("original (O(n²))", clientesRecurrentes, datos);
  } else {
    console.log("original (O(n²)): no se ejecuta, tardaría demasiado (ver estimación del MiniReto 6)");
  }
  medir("Set (O(n))", clientesRecurrentesSet, datos);
  medir("Map (O(n))", clientesRecurrentesMap, datos);
}
