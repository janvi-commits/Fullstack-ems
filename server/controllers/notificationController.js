
import Notification from "../models/Notification.js";


// Get logged-in user's notifications
export const getNotifications = async (req, res) => {
    try {
        const userId = req.session.userId;

        const notifications = await Notification.find({
            recipient: userId
        })
            .sort({ createdAt: -1 })
            .limit(50)
            .populate("sender", "name email");

        const unreadCount = await Notification.countDocuments({
            recipient: userId,
            isRead: false
        });

        return res.status(200).json({
            success: true,
            unreadCount,
            data: notifications
        });

    } catch (error) {
        console.error("GET NOTIFICATIONS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch notifications"
        });
    }
};


// Mark single notification as read
export const markNotificationRead = async (req, res) => {
    try {
        const userId = req.session.userId;
        const { id } = req.params;

        const notification = await Notification.findOneAndUpdate(
            {
                _id: id,
                recipient: userId
            },
            {
                $set: { isRead: true }
            },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Notification marked as read",
            data: notification
        });

    } catch (error) {
        console.error("MARK NOTIFICATION ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update notification"
        });
    }
};


// Mark all notifications as read
export const markAllNotificationsRead = async (req, res) => {
    try {
        const userId = req.session.userId;

        await Notification.updateMany(
            {
                recipient: userId,
                isRead: false
            },
            {
                $set: { isRead: true }
            }
        );

        return res.status(200).json({
            success: true,
            message: "All notifications marked as read"
        });

    } catch (error) {
        console.error("MARK ALL NOTIFICATIONS ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update notifications"
        });
    }
};


// Delete one notification
export const deleteNotification = async (req, res) => {
  try {
    const userId = req.session.userId;
    const { id } = req.params;

    const deletedNotification = await Notification.findOneAndDelete({
      _id: id,
      recipient: userId
    });

    if (!deletedNotification) {
      return res.status(404).json({
        success: false,
        message: "Notification not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Notification deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete notification"
    });
  }
};


// Delete all notifications of the logged-in user
export const deleteAllNotifications = async (req, res) => {
  try {
    const userId = req.session.userId;

    await Notification.deleteMany({
      recipient: userId
    });

    return res.status(200).json({
      success: true,
      message: "All notifications deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete notifications"
    });
  }
};