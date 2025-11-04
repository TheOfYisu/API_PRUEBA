import helmet from "helmet";
import rateLimit from "express-rate-limit";
import express, { Express } from "express";

export const useSecurity = (app: Express) => {
  app.use(helmet()); // Protección básica de seguridad HTTP
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 minutos
      max: 100, // Límite de 100 solicitudes por IP
      message: "Demasiadas solicitudes desde esta IP, intenta más tarde.",
      standardHeaders: true,
      legacyHeaders: false,
    })
  );
};
