
import { Router } from "express";
import { protect } from "../middleware/auth.js";

import {
    getNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    deleteAllNotifications
} from "../controllers/notificationController.js";

const notificationRouter = Router();

notificationRouter.get("/", protect, getNotifications);

notificationRouter.patch("/read-all", protect, markAllNotificationsRead);

notificationRouter.patch("/:id/read", protect, markNotificationRead);

notificationRouter.delete("/delete-all", protect, deleteAllNotifications);

notificationRouter.delete("/:id", protect, deleteNotification);

export default notificationRouter;
    