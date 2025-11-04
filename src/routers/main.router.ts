import { Router } from "express";
import publicRouter from "./public.router";
import mailRouter from "./mail.router";

const useRouter = Router();

useRouter.use("/public", publicRouter);

useRouter.use("/mail", mailRouter);

export default useRouter;
