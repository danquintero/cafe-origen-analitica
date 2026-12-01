// MiniReto 6 · Tiempo real de clientesRecurrentes (O(n²))
const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

// 1. Verificar con los datos del Día 1 → debe dar C01, C02 y C03
console.log("Datos del Día 1:", clientesRecurrentes(ventas));

// 2. Medir el tiempo con tamaños que se duplican
const tamaños = [1000, 2000, 4000, 8000, 16000];

for (const n of tamaños) {
  const datos = generarVentas(n); // se genera ANTES de medir
  const comparaciones = (n * (n - 1)) / 2;

  console.time(`n = ${n}`);
  clientesRecurrentes(datos);
  console.timeEnd(`n = ${n}`);
  console.log(`   comparaciones: ${comparaciones.toLocaleString("es-CO")}`);
}

// 3. Solo si tu estimación para 100.000 es menor a 2 minutos, quita las // :
// const grande = generarVentas(100000);
// console.time("n = 100000");
// clientesRecurrentes(grande);
// console.timeEnd("n = 100000");
