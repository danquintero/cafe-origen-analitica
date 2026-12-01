// MiniReto 5 · Cuántas operaciones hace cada función según el tamaño n
const { generarVentas } = require("./generador");
const {
  totalVendidoContado, ventaMayorContado, totalPorCiudadContado, primeraVenta,
} = require("./analitica");

const tamaños = [100, 1000, 10000, 100000];
const filas = [];

for (const tamaño of tamaños) {
  const ventas = generarVentas(tamaño);

  // Un contador nuevo por función, todos en 0
  const c1 = { operaciones: 0 };
  const c2 = { operaciones: 0 };
  const c3 = { operaciones: 0 };
  const c4 = { operaciones: 0 };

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
