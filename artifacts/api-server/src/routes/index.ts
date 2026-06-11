import { Router, type IRouter } from "express";
import healthRouter from "./health";
import exercisesRouter from "./exercises";
import progressRouter from "./progress";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/exercises/responses", exercisesRouter);
router.use("/progress", progressRouter);

export default router;
