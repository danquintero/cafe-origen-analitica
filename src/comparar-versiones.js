// MiniReto 12 · Tiempo total del análisis v0.1 vs. v1.0
// v0.1: el análisis con la versión original de clientes recurrentes (O(n²))
// v1.0: el mismo análisis con las versiones optimizadas (todo O(n))
// Uso: node src/comparar-versiones.js            → 10.000 y 100.000 (v0.1 solo con 10.000)
//      node src/comparar-versiones.js completo   → también v0.1 con 100.000 (tarda minutos)
const { generarVentas } = require("./generador");
const { catalogo } = require("./catalogo");
const { ventasDiarias } = require("./septiembre");
const a = require("./analitica");

function analisisBase(ventas) {
  a.totalVendido(ventas);
  a.unidadesVendidas(ventas);
  a.ventaMayor(ventas);
  a.ticketPromedio(ventas);
  a.totalPorCiudad(ventas);
  a.unidadesPorProducto(ventas);
  a.topProductosPorValor(ventas, 3);
  a.ventasDelDia(ventas, "2026-09-03");
}

function analisisV01(ventas) {
  analisisBase(ventas);
  a.clientesRecurrentes(ventas); // O(n²)
}

function analisisV10(ventas) {
  analisisBase(ventas);
  a.clientesRecurrentesSet(ventas);
  a.productoEstrellaPorCiudad(ventas);
  a.comboRegalo(catalogo, 87000);
  a.primerClienteUnico(ventas);
  a.mejorSemana(ventasDiarias, 7);
}

const completo = process.argv[2] === "completo";

for (const n of [10000, 100000]) {
  const ventas = generarVentas(n);
  console.log(`\n--- n = ${n.toLocaleString("es-CO")} ---`);

  if (n <= 10000 || completo) {
    console.time("v0.1");
    analisisV01(ventas);
    console.timeEnd("v0.1");
  } else {
    console.log("v0.1: no se ejecuta (usa 'completo' para medirla; tarda minutos)");
  }

  console.time("v1.0");
  analisisV10(ventas);
  console.timeEnd("v1.0");
}
