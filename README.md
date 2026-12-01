# Café Origen · Motor de analítica v1.0

Motor de analítica de ventas para **Café Origen**, una tostadora de café de especialidad de Medellín.
Responde preguntas de negocio sobre el historial de ventas (totales, ciudades, productos, clientes y
tendencias) y está optimizado para trabajar con cientos de miles de ventas en segundos.

Proyecto de Algoritmia 2 · Riwi.

## Requisitos
- [Node.js](https://nodejs.org) (versión LTS)
- Git

## Instalación
```bash
git clone https://github.com/danquintero/cafe-origen-analitica.git
cd cafe-origen-analitica
```
No necesita instalar dependencias.

## Cómo ejecutarlo
```bash
node src/reporte.js           # reporte completo con los datos reales (12 ventas)
node src/reporte.js 100000    # reporte con 100.000 ventas generadas al azar
```

### Otros scripts
| Comando | Qué hace |
|---|---|
| `node src/explorar.js` | Muestra los datos y su estructura |
| `node src/pruebas.js` | Prueba las funciones básicas con lista completa, de un elemento y vacía |
| `node src/verificar.js` | Comprueba que las versiones con ciclos y con métodos den lo mismo |
| `node src/medir.js` | Cuenta operaciones con 100 a 100.000 ventas |
| `node src/medir-recurrentes.js` | Mide el tiempo de la versión O(n²) de clientes recurrentes |
| `node src/comparar-ciudad.js` | Compara la cadena de métodos con la versión de una pasada |
| `node src/recurrentes-optimizado.js` | Verifica y mide clientes recurrentes: original, Set y Map |
| `node src/probar-combos.js` | Combo de regalo, producto estrella y cliente para cupón |
| `node src/probar-rachas.js` | Mejor semana (ventana deslizante) y par más cercano (dos punteros) |
| `node src/comparar-versiones.js` | Tiempo del análisis completo v0.1 vs. v1.0 |

## Preguntas que responde
- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuál fue la venta más grande y cuánto gasta en promedio un cliente por compra?
- ¿Cuánto se vendió en cada ciudad y cuántas unidades de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo le fue a un día específico?
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué dos productos suman exactamente el valor de una tarjeta regalo de $87.000?
- ¿Cuál es el primer cliente que compró una sola vez (para enviarle un cupón)?
- ¿Cuál fue la mejor semana de ventas de septiembre?
- ¿Qué dos productos se acercan más a un presupuesto sin superarlo?

## Estructura
```
cafe-origen-analitica/
├── src/
│   ├── datos.js                 # 12 ventas reales
│   ├── catalogo.js              # catálogo de productos con precios
│   ├── septiembre.js            # totales diarios de septiembre
│   ├── analitica.js             # todas las funciones del motor
│   ├── generador.js             # generarVentas(n): datos de prueba
│   ├── reporte.js               # reporte final v1.0
│   └── ...                      # scripts de exploración, pruebas y medición
├── bitacora.md                  # proceso: datos, pseudocódigo, trazas, mediciones y depuración
├── RENDIMIENTO.md               # complejidad de cada función y comparación v0.1 vs. v1.0
└── README.md
```

## Rendimiento
Todas las funciones del reporte final son O(n) u O(n log n). La más costosa de la v0.1,
clientes recurrentes (O(n²)), se reemplazó por una versión con Set (O(n)).
Detalles y mediciones en [RENDIMIENTO.md](RENDIMIENTO.md).
