const fs = require("fs");
const ARCHIVO_DATOS = "datos.txt";

fs.writeFile(ARCHIVO_DATOS, "hola", (err) => {
  if (err) {
    console.error("Error al editar:", err);
  } else {
    console.log("Archivo editado correctamente");
  }
});
