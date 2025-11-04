import express from "express";
import { useSecurity } from "./config/security";
import { useCors } from "./config/cors";
import useRouter from "./routers/main.router";
//import emailRoutes from "./routes";

const app = express();

// Middlewares and Security
useSecurity(app);
useCors(app);

// Routes
app.use(express.json());
app.use("/api", useRouter);

// Route to redirect to the public status page
app.get("/", (req, res) => {
  res.redirect("/api/public/status");
});

// Route to redirect to the public not-found page
app.use((req, res) => {
  res.redirect("/api/public/not-found");
});

export default app;
