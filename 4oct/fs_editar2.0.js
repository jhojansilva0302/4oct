const fs = require("fs");
const ARCHIVO_DATOS = "datos.txt";

// Leer el archivo
fs.readFile(ARCHIVO_DATOS, "utf8", (err, data) => {
  if (err) {
    console.error("Error al leer:", err);
    return;
  }

  const nuevoContenido = data + "\n" + new Date().toLocaleString();

  fs.writeFile(ARCHIVO_DATOS, nuevoContenido, (error) => {
    if (error) {
      console.error("Error al escribir:", error);
    } else {
      console.log("Archivo editado correctamente ✅");
    }
  });
});
