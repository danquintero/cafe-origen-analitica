// MiniReto 5 · Generador de ventas de prueba

// Productos con su precio (iguales a los del Día 1)
const PRODUCTOS = [
  { nombre: "Origen Huila 500 g", precio: 42000 },
  { nombre: "Origen Nariño 250 g", precio: 26000 },
  { nombre: "Origen Sierra 500 g", precio: 45000 },
  { nombre: "Prensa francesa", precio: 95000 },
  { nombre: "Molino manual", precio: 120000 },
];

// Ciudades donde se vende (iguales a las del Día 1)
const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];

// Entero al azar entre min y max (los dos incluidos)
function enteroAlAzar(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Elige un elemento al azar de una lista
function elegir(lista) {
  return lista[enteroAlAzar(0, lista.length - 1)];
}

// Devuelve un arreglo de n ventas con la estructura del Día 1
function generarVentas(n) {
  const ventas = [];
  const totalClientes = Math.max(1, Math.floor(n / 3)); // entre 1 y n/3 clientes distintos

  for (let i = 0; i < n; i++) {
    const producto = elegir(PRODUCTOS);
    const dia = enteroAlAzar(1, 30);

    ventas.push({
      id: i + 1,
      fecha: "2026-09-" + String(dia).padStart(2, "0"),
      cliente: "C" + enteroAlAzar(1, totalClientes),
      producto: producto.nombre,
      ciudad: elegir(CIUDADES),
      cantidad: enteroAlAzar(1, 5),
      precio: producto.precio,
    });
  }

  return ventas;
}

module.exports = { generarVentas };

// Prueba: solo se ejecuta si corres ESTE archivo directamente
if (require.main === module) {
  const prueba = generarVentas(30);
  console.log("Cantidad generada:", prueba.length);
  console.table(prueba.slice(0, 10));
}
