const fs = require("fs");
const ARCHIVO = "factura.txt";

fs.readFile(ARCHIVO, "utf8", (err, data) => {
  if (err) console.log("Error al leer la factura");
  else console.log(data);
});