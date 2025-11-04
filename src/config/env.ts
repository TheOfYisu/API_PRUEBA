import dotenv from "dotenv";
import { IEnv } from "../interfaces/env.interface";

dotenv.config();

function getEnvVariable(key: string, defaultValue?: string): string {
  const value = process.env[key];
  if (!value && !defaultValue) {
    throw new Error(`La variable de entorno ${key} no está definida.`);
  }
  return value || defaultValue!;
}

export const useEnv: IEnv = Object.freeze({
  SMTP_HOST: getEnvVariable("SMTP_HOST"),
  SMTP_PORT: Number(getEnvVariable("SMTP_PORT")),
  SMTP_USER: getEnvVariable("SMTP_USER"),
  SMTP_PASSWORD: getEnvVariable("SMTP_PASSWORD"),
  EMAIL_FROM: getEnvVariable("EMAIL_FROM"),
  EMAIL_FROM_NAME: getEnvVariable("EMAIL_FROM_NAME"),
  ALLOWED_ORIGINS: getEnvVariable("ALLOWED_ORIGINS"),
  SERVER_PORT: Number(getEnvVariable("SERVER_PORT")),
  EMAIL_NAME: getEnvVariable("EMAIL_NAME"),
});
