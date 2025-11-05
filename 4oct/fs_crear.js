const fs = require("fs");
const ARCHIVO_DATOS = "datos.txt";

fs.writeFile(ARCHIVO_DATOS, "Hola mundo", (err) => {
  if (err) {
    console.error("Error:", err);
  } else {
    console.log("Archivo creado correctamente");
  }
});
