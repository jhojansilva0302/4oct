const fs = require("fs");
const ARCHIVO = "factura.txt";

fs.readFile(ARCHIVO, "utf8", (err, data) => {
  if (err) return console.log("Error al leer");

  let nuevo = "\nChocolate: $6000 + IVA $1140 = $7140";

  fs.writeFile(ARCHIVO, data + nuevo, (error) => {
    if (error) console.log("Error al editar");
    else console.log("Factura editada ");
  });
});