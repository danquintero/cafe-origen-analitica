// MiniReto 11 · Ventana deslizante y dos punteros
const { ventasDiarias } = require("./septiembre");
const { catalogo } = require("./catalogo");
const { mejorSemanaBruta, mejorSemana, parMasCercano } = require("./analitica");

// OK si las dos versiones dan el mismo total y el mismo día de inicio
function coinciden(a, b) {
  if (a.total === b.total && a.inicio === b.inicio) {
    return "OK";
  }
  return "DIFERENTE";
}

// --- Mejor semana ---
console.log("=== Mejor semana de septiembre (k = 7) ===");
const bruta = mejorSemanaBruta(ventasDiarias, 7);
const ventana = mejorSemana(ventasDiarias, 7);
console.log("Fuerza bruta:", bruta);
console.log("Ventana:     ", ventana);
console.log("¿Coinciden?", coinciden(bruta, ventana));
console.log("k mayor que los días:", mejorSemana(ventasDiarias, 40)); // null

// Primeras 3 posiciones de la ventana (para la traza)
let suma = 0;
for (let i = 0; i < 7; i++) {
  suma = suma + ventasDiarias[i];
}
console.log("Ventana días 1-7:", suma);
suma = suma + ventasDiarias[7] - ventasDiarias[0];
console.log("Ventana días 2-8:", suma);
suma = suma + ventasDiarias[8] - ventasDiarias[1];
console.log("Ventana días 3-9:", suma);

// --- 100.000 días al azar ---
console.log("\n=== 100.000 días al azar (k = 7) ===");
const dias = [];
for (let i = 0; i < 100000; i++) {
  dias.push(Math.floor(Math.random() * 900) + 100);
}
console.time("fuerza bruta O(n×k)");
const b = mejorSemanaBruta(dias, 7);
console.timeEnd("fuerza bruta O(n×k)");
console.time("ventana O(n)");
const v = mejorSemana(dias, 7);
console.timeEnd("ventana O(n)");
console.log("¿Coinciden?", coinciden(b, v));

// --- Par más cercano al presupuesto ---
console.log("\n=== Par más cercano al presupuesto ===");
for (const presupuesto of [100000, 140000, 40000]) {
  const par = parMasCercano(catalogo, presupuesto);
  if (par === null) {
    console.log(`${presupuesto}: sin solución (null)`);
  } else {
    console.log(`${presupuesto}: ${par.productos[0].producto} + ${par.productos[1].producto} = ${par.total}`);
  }
}
