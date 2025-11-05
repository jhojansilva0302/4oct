const fs = require("fs");
const ARCHIVO = "factura.txt";

fs.unlink(ARCHIVO, (err) => {
  if (err) console.log("Error al borrar");
  else console.log("Factura eliminada");
});