import dotenv from "dotenv";
import app from "./src/app";
import { useEnv } from "./src/config/env";

dotenv.config();

const PORT = useEnv.SERVER_PORT;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
