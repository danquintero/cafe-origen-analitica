// MiniReto 12 · Reporte final v1.0
// Uso:
//   node src/reporte.js           → datos reales del Día 1
//   node src/reporte.js 100000    → 100.000 ventas generadas al azar
const { ventas: ventasReales } = require("./datos");
const { generarVentas } = require("./generador");
const { catalogo } = require("./catalogo");
const { ventasDiarias } = require("./septiembre");
const {
  valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia,
  clientesRecurrentesSet, productoEstrellaPorCiudad, comboRegalo,
  primerClienteUnico, mejorSemana,
} = require("./analitica");

// process.argv[2] es lo que se escribe después de "node src/reporte.js"
const parametro = process.argv[2];
let ventas = ventasReales;
let origen = "datos reales del Día 1";
if (parametro !== undefined) {
  const n = Number(parametro);
  if (Number.isInteger(n) && n > 0) {
    ventas = generarVentas(n);
    origen = `${n.toLocaleString("es-CO")} ventas generadas`;
  } else {
    console.log(`Parámetro inválido: "${parametro}". Se usan los datos reales del Día 1.`);
  }
}

const ANCHO = 32;

// Formato de pesos colombianos: 985000 → $985.000
function pesos(valor) {
  return "$" + Math.round(valor).toLocaleString("es-CO");
}

function titulo(texto) {
  console.log("");
  console.log(texto);
  console.log("-".repeat(50));
}

function fila(etiqueta, valor) {
  console.log(etiqueta.padEnd(ANCHO), valor);
}

console.time("Tiempo total del reporte");

console.log("=".repeat(50));
console.log("   CAFÉ ORIGEN · Reporte de ventas v1.0");
console.log(`   Fuente: ${origen}`);
console.log("=".repeat(50));

// 1. Resumen general
titulo("1. RESUMEN GENERAL");
const mayor = ventaMayor(ventas);
fila("Total vendido:", pesos(totalVendido(ventas)));
fila("Unidades vendidas:", unidadesVendidas(ventas));
fila("Ticket promedio:", pesos(ticketPromedio(ventas)));
if (mayor === null) {
  fila("Venta más grande:", "Sin ventas");
} else {
  fila("Venta más grande:", `#${mayor.id} ${mayor.producto} (${pesos(valorVenta(mayor))})`);
}

// 2. Ventas por ciudad
titulo("2. VENTAS POR CIUDAD");
for (const par of Object.entries(totalPorCiudad(ventas))) {
  fila("  " + par[0], pesos(par[1]));
}

// 3. Unidades por producto
titulo("3. UNIDADES POR PRODUCTO");
for (const par of Object.entries(unidadesPorProducto(ventas))) {
  fila("  " + par[0], par[1]);
}

// 4. Top 3 productos por valor
titulo("4. TOP 3 PRODUCTOS POR VALOR");
let puesto = 1;
for (const item of topProductosPorValor(ventas, 3)) {
  fila(`  ${puesto}. ${item.producto}`, pesos(item.valor));
  puesto = puesto + 1;
}

// 5. Resumen de un día con ventas y uno sin ventas
function mostrarDia(fecha) {
  const r = ventasDelDia(ventas, fecha);
  titulo(`5. RESUMEN DEL DÍA ${r.fecha}`);
  if (r.cantidadVentas === 0) {
    console.log("  Sin ventas registradas este día.");
  }
  fila("  Ventas:", r.cantidadVentas);
  fila("  Total:", pesos(r.total));
  fila("  Unidades:", r.unidades);
  fila("  Ticket promedio:", pesos(r.ticket));
}
mostrarDia("2026-09-03");
mostrarDia("2026-10-01"); // fuera del rango de los datos: siempre sin ventas

// 6. Clientes recurrentes (versión optimizada con Set)
titulo("6. CLIENTES RECURRENTES");
const recurrentes = clientesRecurrentesSet(ventas);
fila("Cantidad:", recurrentes.length);
const muestra = recurrentes.slice(0, 10);
let textoMuestra = muestra.join(", ");
if (recurrentes.length > 10) {
  textoMuestra = textoMuestra + ", ...";
}
fila("Clientes:", textoMuestra);

// 7. Producto estrella por ciudad
titulo("7. PRODUCTO ESTRELLA POR CIUDAD");
for (const par of Object.entries(productoEstrellaPorCiudad(ventas))) {
  fila("  " + par[0], par[1]);
}

// 8. Combo sugerido para la tarjeta regalo de $87.000
titulo("8. COMBO PARA TARJETA REGALO DE $87.000");
const combo = comboRegalo(catalogo, 87000);
if (combo === null) {
  console.log("  No hay dos productos que sumen exactamente $87.000.");
} else {
  fila("  Producto 1:", `${combo[0].producto} (${pesos(combo[0].precio)})`);
  fila("  Producto 2:", `${combo[1].producto} (${pesos(combo[1].precio)})`);
}

// 9. Cliente para el cupón de regreso
titulo("9. CLIENTE PARA CUPÓN DE REGRESO");
const cupon = primerClienteUnico(ventas);
if (cupon === null) {
  console.log("  Todos los clientes compraron más de una vez.");
} else {
  fila("  Primer cliente con una sola compra:", cupon);
}

// 10. Mejor semana de septiembre
titulo("10. MEJOR SEMANA DE SEPTIEMBRE");
const semana = mejorSemana(ventasDiarias, 7);
fila("  Días:", `${semana.inicio} al ${semana.inicio + 6} de septiembre`);
fila("  Total:", pesos(semana.total * 1000)); // los datos están en miles de pesos

console.log("");
console.timeEnd("Tiempo total del reporte");
