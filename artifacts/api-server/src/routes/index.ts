import { Router, type IRouter } from "express";
import healthRouter from "./health";
import articlesRouter from "./articles";
import pricesRouter from "./prices";
import highlightsRouter from "./highlights";
import voiceRouter from "./voice";

const router: IRouter = Router();

router.use(healthRouter);
router.use(articlesRouter);
router.use(pricesRouter);
router.use(highlightsRouter);
router.use(voiceRouter);

export default router;
