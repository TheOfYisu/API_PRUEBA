import cors from "cors";
import { Express } from "express";
import { useEnv } from "../config/env";

const origin = useEnv.ALLOWED_ORIGINS ? useEnv.ALLOWED_ORIGINS.split(",") : [];

const corsOptions = {
  origin: origin.length > 0 ? origin : "*",
  methods: ["POST"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

console.log("CORS Origins allowed:", corsOptions.origin);

export const useCors = (app: Express) => {
  app.use(cors(corsOptions));
};
