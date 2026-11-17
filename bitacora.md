# Bitácora - Café Origen

## MiniReto 1 · Exploración de datos

### Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| id | número | Identificador único de cada venta (del 1 al 12) |
| fecha | texto | Día en que se hizo la venta, formato año-mes-día |
| cliente | texto | Código del cliente que compró (ej. "C01") |
| producto | texto | Nombre del producto vendido |
| ciudad | texto | Ciudad donde se hizo la venta |
| cantidad | número | Unidades vendidas en esa venta |
| precio | número | Precio de UNA unidad, en pesos colombianos |

Nota: el valor total de una venta no está guardado; se calcula como `cantidad × precio`.

### Casos borde detectados

| # | Problema | Dónde | Decisión |
|---|---|---|---|
| 1 | Ciudad escrita en minúscula: "medellín" | Venta id 5 | Al comparar ciudades, normalizar con `trim()` y `toLowerCase()` para que cuente como Medellín. No modifico los datos originales. |
| 2 | Venta con cantidad 0 | Venta id 8 | La trato como venta anulada: no suma dinero ni unidades y no cuenta como venta válida en el ticket promedio. |
| 3 | Clientes que se repiten (C01 compra 3 veces; C02 y C03, 2 veces) | Ventas 1, 4, 11 / 2, 7 / 3, 9 | No es un error: un cliente puede comprar varias veces. Para contar ventas uso el `id`, no el cliente. |
| 4 | Posibles espacios sobrantes en ciudades (ej. "Bogotá ") | Revisar en Moodle | Mismo tratamiento que el caso 1: `trim()` antes de comparar o agrupar. |