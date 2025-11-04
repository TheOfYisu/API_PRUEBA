import { Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import { sendDynamicEmail } from "../services/email.send";

export const encuesta_satisfaccion_controller = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { proceso, satisfaccion, tiempo, motivo } = req.body;

    const subject = "📋 Nueva respuesta – Encuesta de Satisfacción IUB";

    const htmlPath = path.join(
      process.cwd(),
      "src/templates/mail/encuesta_satisfaccion.html"
    );
    let htmlTemplate = fs.readFileSync(htmlPath, "utf8");

    htmlTemplate = htmlTemplate.replace("{{proceso}}", proceso);
    htmlTemplate = htmlTemplate.replace("{{satisfaccion}}", satisfaccion);
    htmlTemplate = htmlTemplate.replace("{{tiempo}}", tiempo);
    htmlTemplate = htmlTemplate.replace("{{motivo}}", motivo);
    htmlTemplate = htmlTemplate.replace(
      "{{year}}",
      new Date().toLocaleString("es-CO", { timeZone: "America/Bogota" })
    );

    // Esperamos a que se complete el envío
    const responseUser = await sendDynamicEmail(
      "jdgarizao.tsi@unibarranquilla.edu.co",
      htmlTemplate,
      subject,
      undefined
    );

    console.log(responseUser);

    res.status(200).json({
      message: "Encuesta enviada correctamente.",
      response: responseUser,
    });
  } catch (error) {
    console.error(
      "An error occurred in encuesta_satisfaccion_controller:",
      error
    );
    res.status(500).json({ message: "Error al enviar la encuesta" });
  }
};
