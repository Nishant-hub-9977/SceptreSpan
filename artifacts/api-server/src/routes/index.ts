import { Router, type IRouter } from "express";
import healthRouter from "./health";
import parseCommandRouter from "./parseCommand";

const router: IRouter = Router();

router.use(healthRouter);
router.use(parseCommandRouter);

export default router;
