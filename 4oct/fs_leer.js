const fs = require("fs");
const ARCHIVO_DATOS = "datos.txt";

fs.readFile(ARCHIVO_DATOS, "utf8", (err, data) => {
  if (err) {
    console.error("Error :", err);
  } else {
    console.log("Contenido :");
    console.log(data);
  }
});
