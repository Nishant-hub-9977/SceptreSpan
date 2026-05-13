import { Router, type IRouter } from "express";
import healthRouter from "./health";
import parseCommandRouter from "./parseCommand";
import statusRouter from "./status";
import sessionRouter from "./session";

const router: IRouter = Router();

router.use(healthRouter);
router.use(sessionRouter);
router.use(parseCommandRouter);
router.use(statusRouter);

export default router;
