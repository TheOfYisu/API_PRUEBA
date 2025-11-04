# Configuración de Seguridad en Express

Este proyecto incluye una configuración básica de seguridad para aplicaciones Express. La seguridad se implementa utilizando los middlewares `helmet` y `express-rate-limit`.

## ¿Para qué sirve?

1. **Protección contra ataques comunes:**

   - `helmet` ayuda a proteger la aplicación configurando encabezados HTTP relacionados con la seguridad. Esto previene ataques como:
     - XSS (Cross-Site Scripting)
     - Clickjacking
     - Exposición de información del servidor

2. **Limitación de solicitudes:**
   - `express-rate-limit` limita la cantidad de solicitudes que un cliente puede realizar en un período de tiempo. Esto es útil para:
     - Prevenir ataques de fuerza bruta
     - Mitigar ataques DDoS

## Beneficios

- **Seguridad mejorada:** Reduce la exposición a vulnerabilidades comunes.
- **Protección contra abuso:** Limita el número de solicitudes por IP, protegiendo el servidor de sobrecargas.
- **Cumplimiento de mejores prácticas:** Implementa configuraciones recomendadas para aplicaciones web seguras.

## Requisitos

- **Helmet:** Configura encabezados HTTP seguros.
- **Express Rate Limit:** Controla la cantidad de solicitudes por IP.
# API_PRUEBA
# API_PRUEBA
