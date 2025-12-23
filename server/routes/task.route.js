import express from "express"
import { adminOnly, verifyToken } from "../utils/verifyUser"
import CreateTask from "../../client/src/pages/admin/CreateTask"

const router=express.Router()

router.post("/create",verifyToken,adminOnly,CreateTask)





export default router