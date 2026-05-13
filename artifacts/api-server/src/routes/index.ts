import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import parseCommandRouter from "./parseCommand";
import statusRouter from "./status";
import sessionRouter from "./session";
import meRouter from "./me";
import auditShareRouter from "./auditShare";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(meRouter);
router.use(sessionRouter);
router.use(parseCommandRouter);
router.use(statusRouter);
router.use(auditShareRouter);

export default router;
