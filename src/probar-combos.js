// MiniReto 10 · Combos de regalo y frecuencias
const { ventas } = require("./datos");
const { catalogo } = require("./catalogo");
const {
  comboRegaloBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico,
} = require("./analitica");

// Muestra un combo como texto legible
function mostrarCombo(combo) {
  if (combo === null) {
    return "No existe combinación";
  }
  return `${combo[0].producto} ($${combo[0].precio}) + ${combo[1].producto} ($${combo[1].precio})`;
}

console.log("=== Combo de regalo ===");
for (const valor of [87000, 61000, 50000]) {
  console.log(`Valor ${valor}`);
  console.log("  Fuerza bruta:", mostrarCombo(comboRegaloBruta(catalogo, valor)));
  console.log("  Con Map:     ", mostrarCombo(comboRegalo(catalogo, valor)));
}
console.log("Catálogo vacío:", mostrarCombo(comboRegalo([], 87000)));

console.log("\n=== Producto estrella por ciudad ===");
console.log(productoEstrellaPorCiudad(ventas));
console.log("Lista vacía:", productoEstrellaPorCiudad([]));

console.log("\n=== Primer cliente único (cupón) ===");
console.log("Datos del Día 1:", primerClienteUnico(ventas)); // C04
console.log("Lista vacía:", primerClienteUnico([]));          // null
