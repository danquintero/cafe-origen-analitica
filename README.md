# Café Origen · Motor de analítica v0.1

Proyecto de Algoritmia 2 (Riwi). Analiza el historial de ventas de Café Origen,
una tostadora de café de especialidad de Medellín, para responder preguntas de negocio.

## Requisitos
- Node.js (versión LTS)

## Cómo ejecutar
    node src/reporte.js     # reporte completo para la gerente
    node src/explorar.js    # exploración de los datos
    node src/verificar.js   # compara versiones con ciclo vs. con métodos

## Preguntas que responde
- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuál fue la venta más grande?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo le fue a un día específico?

## Estructura
- `src/datos.js` — historial de ventas (12 registros)
- `src/analitica.js` — funciones de análisis
- `src/explorar.js`, `src/verificar.js`, `src/reporte.js` — scripts
- `bitacora.md` — diccionario de datos, pseudocódigo, trazas y depuración