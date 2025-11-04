import { Router } from "express";
import path from "path";

const publicRouter = Router();

publicRouter.get("/status", (req, res) => {
  const filePath = path.join(process.cwd(), "src/templates/pages/status.html");
  console.log("Ruta del archivo HTML:", filePath);
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error al enviar el archivo:", err);
      res.status(500).send("Error al cargar la vista HTML.");
    }
  });
});

publicRouter.get("/not-found", (req, res) => {
  const filePath = path.join(
    process.cwd(),
    "src/templates/pages/not_found.html"
  );
  console.log("Ruta del archivo HTML:", filePath);
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error al enviar el archivo:", err);
      res.status(500).send("Error al cargar la vista HTML.");
    }
  });
});

export default publicRouter;
