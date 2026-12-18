export type Precio = {
  nombre: string;
  detalle: string;
  /** Price in MXN. `null` shows "Consultar en tienda" until the real one is set. */
  precio: number | null;
};

// TODO: put the real prices in `precio` (whole pesos, for example 55). While a
// value is null the page says "Consultar en tienda" instead of showing a number.
export const precios: Precio[] = [
  { nombre: "Cono", detalle: "Una o dos bolas, a tu elección", precio: null },
  { nombre: "1/2 litro", detalle: "Para llevar, hasta 2 sabores", precio: null },
  { nombre: "1 litro", detalle: "Para llevar, hasta 3 sabores", precio: null },
];
