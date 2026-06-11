import { Router, type IRouter } from "express";
import healthRouter from "./health";
import exercisesRouter from "./exercises";
import progressRouter from "./progress";
import seedRouter from "./seed";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/exercises/responses", exercisesRouter);
router.use("/progress", progressRouter);
router.use("/seed-examples", seedRouter);

export default router;
