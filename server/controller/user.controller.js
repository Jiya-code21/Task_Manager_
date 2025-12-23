import User from "../models/user.model.js"
import Task from "../models/task.model.js"

// ================= GET USERS =================
export const getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password")

        const usersWithTaskCount = await Promise.all(
            users.map(async (user) => {
                const pendingTasks = await Task.countDocuments({
                    assignedTo: user._id,
                    status: "Pending",
                })

                const inProgressTasks = await Task.countDocuments({
                    assignedTo: user._id,
                    status: "In Progress",
                })

                const completedTasks = await Task.countDocuments({
                    assignedTo: user._id,
                    status: "Completed",
                })

                return {
                    ...user._doc,
                    pendingTasks,
                    inProgressTasks,
                    completedTasks,
                }
            })
        )

        res.status(200).json(usersWithTaskCount)

    } catch (error) {
        next(error)
    }
}
