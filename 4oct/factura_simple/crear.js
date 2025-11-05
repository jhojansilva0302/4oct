const fs = require("fs");
const ARCHIVO = "factura.txt";

let productos = [
  ["Pan", 2000],
  ["Leche", 3500],
  ["Huevos", 10000],
  ["Azúcar", 4000],
  ["Café", 8000],
  ["Sal", 2500],
  ["Aceite", 12000],
  ["Arroz", 5000],
  ["Galletas", 3000],
  ["Jabón", 2500]
];


let texto = "";
texto += "========================================\n";
texto += "              FACTURA DE COMPRA\n";
texto += "========================================\n\n";

let total = 0;

for (let i = 0; i < productos.length; i++) {
  let nombre = productos[i][0];
  let precio = productos[i][1];
  let iva = precio * 0.19;
  let totalConIva = precio + iva;
  total += totalConIva;

  texto += "Producto: " + nombre + "\n";
  texto += "Precio: $" + precio + "\n";
  texto += "IVA (19%): $" + iva.toFixed(0) + "\n";
  texto += "Total con IVA: $" + totalConIva.toFixed(0) + "\n";
  texto += "----------------------------------------\n";
}

texto += "\n========================================\n";
texto += "TOTAL A PAGAR: $" + total.toFixed(0) + "\n";
texto += "Fecha: " + new Date().toLocaleString() + "\n";
texto += "========================================\n";

fs.writeFile(ARCHIVO, texto, (err) => {
  if (err) console.log("Error al crear la factura ");
  else console.log("Factura creada correctamente ");
});
