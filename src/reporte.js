const { ventas } = require("./datos");
const {
    valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
    totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia,
} = require("./analitica");

const ANCHO = 30;

// Formato de pesos colombianos: 985000 → $985.000
function pesos(valor) {
    return "$" + Math.round(valor).toLocaleString("es-CO");
}

function titulo(texto) {
    console.log("");
    console.log(texto);
    console.log("-".repeat(45));
}

function fila(etiqueta, valor) {
    console.log(etiqueta.padEnd(ANCHO), valor);
}

console.log("=".repeat(45));
console.log("   CAFÉ ORIGEN · Reporte de ventas v0.1");
console.log("=".repeat(45));

// 1. Resumen general
titulo("1. RESUMEN GENERAL");
const mayor = ventaMayor(ventas);
fila("Total vendido:", pesos(totalVendido(ventas)));
fila("Unidades vendidas:", unidadesVendidas(ventas));
fila("Ticket promedio:", pesos(ticketPromedio(ventas)));
fila("Venta más grande:", `#${mayor.id} ${mayor.producto} (${pesos(valorVenta(mayor))})`);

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

// 5. Resumen por día (uno con ventas y uno sin ventas)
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
mostrarDia("2026-09-10");

console.log("");