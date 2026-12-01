// MiniReto 3 · Cada método debe dar lo mismo que el ciclo que reemplaza
const { ventas } = require("./datos");
const a = require("./analitica");

// Muestra OK si los dos resultados son iguales
function comparar(nombre, ciclo, metodo) {
  let resultado = "DIFERENTE";
  if (ciclo === metodo) {
    resultado = "OK";
  }
  console.log(resultado, "-", nombre, "| ciclo:", ciclo, "| método:", metodo);
}

const listas = [
  { nombre: "completa", datos: ventas },
  { nombre: "una venta", datos: [ventas[0]] },
  { nombre: "vacía", datos: [] },
];

for (const lista of listas) {
  comparar(`totalVendido (${lista.nombre})`, a.totalVendido(lista.datos), a.totalVendidoM(lista.datos));
  comparar(`unidadesVendidas (${lista.nombre})`, a.unidadesVendidas(lista.datos), a.unidadesVendidasM(lista.datos));
  comparar(`ventasPorCiudad Medellín (${lista.nombre})`, a.ventasPorCiudad(lista.datos, "Medellín"), a.ventasPorCiudadM(lista.datos, "Medellín"));
}

// totalPorCiudad debe tener exactamente 4 ciudades
comparar("cantidad de ciudades", Object.keys(a.totalPorCiudad(ventas)).length, 4);

// El orden original de ventas no debe cambiar después de ordenar
const idsAntes = ventas.map((venta) => venta.id).join(",");
a.topProductosPorValor(ventas, 3);
const idsDespues = ventas.map((venta) => venta.id).join(",");
comparar("orden original de ventas", idsAntes, idsDespues);
