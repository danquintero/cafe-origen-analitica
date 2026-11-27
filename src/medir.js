const { generarVentas } = require("./generador");
const { totalVendidoContado, ventaMayorContado, totalPorCiudadContado, primeraVenta } = require("./analitica");

const tamaños = [100, 1000, 10000, 100000];
const filas = [];

for (const tamaño of tamaños) {
    const ventas = generarVentas(tamaño);

    const c1 = { operaciones: 0 };
    const c2 = { operaciones: 0 };
    const c3 = { operaciones: 0 };
    const c4 = { operaciones: 0 };

    // LLAMAR (no crear) cada función con su contador
    totalVendidoContado(ventas, c1);
    ventaMayorContado(ventas, c2);
    totalPorCiudadContado(ventas, c3);
    primeraVenta(ventas, c4);

    filas.push({
        n: tamaño,
        totalVendido: c1.operaciones,
        ventaMayor: c2.operaciones,
        totalPorCiudad: c3.operaciones,
        primeraVenta: c4.operaciones,
    });
}

console.table(filas);