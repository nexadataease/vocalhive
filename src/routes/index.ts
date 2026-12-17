import  express  from "express";
import authRoutes from "./userRoutes";


const indexRouter= express.Router();



indexRouter.use('/auth', authRoutes);


export default indexRouter;