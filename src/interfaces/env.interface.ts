export interface IEnv {
  SMTP_HOST: string;
  SMTP_PORT: number;
  SMTP_USER: string;
  SMTP_PASSWORD: string;
  EMAIL_FROM: string;
  EMAIL_FROM_NAME: string;
  ALLOWED_ORIGINS: string;
  SERVER_PORT: number;
  EMAIL_NAME: string;
}
