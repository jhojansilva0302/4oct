const fs = require("fs");

fs.unlink("datos.txt", (err) => {
  if (err) {
    console.error("Error al borrar:", err);
  } else {
    console.log("Archivo borrado correctamente");
  }
});
