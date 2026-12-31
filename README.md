# Planificador quincenal

Un presupuesto para quienes cobran por quincena. Le dice cuánto le queda **libre** después de sus pagos, su ahorro y lo que ya gastó.

Funciona en el navegador, sin cuenta ni instalación. **Sus datos no salen de su equipo.**

## Así se ve

![Animación: anotar ingresos, pagos y gastos, y ver cuánto queda libre](imagenes/uso.gif)

*Montos inventados.*

## Qué gana

- Un solo número: cuánto puede gastar sin tocar sus pagos ni su ahorro, y cuánto es por día.
- Ve qué pagos faltan en la quincena y los marca al pagarlos.
- Nadie más ve sus datos: no hay cuenta, servidor ni publicidad.

| En la computadora | En el celular, con tema oscuro |
| --- | --- |
| <img src="imagenes/computadora.png" alt="Planificador en la computadora" width="460"> | <img src="imagenes/celular.png" alt="Planificador en el celular" width="240"> |

## Usarlo

1. **Code** → **Download ZIP**, y extráigalo.
2. Abra `index.html` con doble clic.
3. En **Ingresos y ahorro**, anote lo que recibe en cada quincena.
4. En **Pagos**, agregue lo que paga todos los meses y su día.
5. Anote sus gastos y marque los pagos que ya hizo.

## Cómo se calcula

`libre = ingreso − pagos de la quincena − ahorro − gastos`

La primera quincena va del 1 al 15. La segunda, del 16 al último día.

## Sus datos

- Se guardan solo en el navegador donde los anota. No pasan del celular a la computadora por sí solos.
- Se pierden si borra los datos del navegador o usa una ventana privada.
- **Descargar copia** crea un archivo con sus montos. Trátelo como un documento privado.

## Límites

- Usa los mismos ingresos y pagos para todos los meses. Si cambia un monto, cambia también en las quincenas anteriores.
- No incluye intereses, tarjetas ni impuestos. No es asesoría financiera.

Hecho con ayuda de Claude (Anthropic). Licencia [MIT](LICENSE).
