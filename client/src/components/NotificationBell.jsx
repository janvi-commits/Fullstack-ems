
import { useEffect, useState } from "react";
import { Bell, CheckCheck, X, Trash2 } from "lucide-react";
import api from "../api/axios.js";

const NotificationBell = () => {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [deletingAll, setDeletingAll] = useState(false);

    // Fetch notifications
    const fetchNotifications = async () => {
        try {
            const response = await api.get("/notifications");

            if (response.data.success) {
                setNotifications(response.data.data);
                setUnreadCount(response.data.unreadCount);
            }
        } catch (error) {
            console.error("Notification fetch error:", error);
        }
    };

    // Initial fetch + refresh every 60 seconds
    useEffect(() => {
        fetchNotifications();

        const interval = setInterval(fetchNotifications, 60000);

        return () => clearInterval(interval);
    }, []);

    // Mark single notification as read
    const handleMarkRead = async (id) => {
        try {
            await api.patch(`/notifications/${id}/read`);

            setNotifications((prev) =>
                prev.map((item) =>
                    item._id === id
                        ? { ...item, isRead: true }
                        : item
                )
            );

            setUnreadCount((prev) => Math.max(0, prev - 1));

        } catch (error) {
            console.error("Mark read error:", error);
        }
    };

    // Mark all notifications as read
    const handleMarkAllRead = async () => {
        try {
            setLoading(true);

            await api.patch("/notifications/read-all");

            setNotifications((prev) =>
                prev.map((item) => ({
                    ...item,
                    isRead: true
                }))
            );

            setUnreadCount(0);

        } catch (error) {
            console.error("Mark all read error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Delete individual notification
    const handleDelete = async (id) => {
        try {
            setDeletingId(id);

            await api.delete(`/notifications/${id}`);

            setNotifications((prev) => {
                const deletedItem = prev.find((item) => item._id === id);

                if (deletedItem && !deletedItem.isRead) {
                    setUnreadCount((count) => Math.max(0, count - 1));
                }

                return prev.filter((item) => item._id !== id);
            });

        } catch (error) {
            console.error("Delete notification error:", error);
        } finally {
            setDeletingId(null);
        }
    };

    // Delete all notifications
    const handleDeleteAll = async () => {
        if (!window.confirm("Are you sure you want to delete all notifications?")) {
            return;
        }

        try {
            setDeletingAll(true);

            await api.delete("/notifications/delete-all");

            setNotifications([]);
            setUnreadCount(0);

        } catch (error) {
            console.error("Delete all notifications error:", error);
        } finally {
            setDeletingAll(false);
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <div className="relative">

            {/* Notification Bell */}
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="relative p-2.5 rounded-xl hover:bg-slate-100 transition"
                aria-label="Notifications"
            >
                <Bell className="w-5 h-5 text-slate-700" />

                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">
                        {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                )}
            </button>

            {/* Notification Dropdown */}
            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="absolute right-0 top-12 z-50 w-[340px] sm:w-96 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">

                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b">
                            <div>
                                <h3 className="font-semibold text-slate-800">
                                    Notifications
                                </h3>

                                <p className="text-xs text-slate-500 mt-1">
                                    {unreadCount} unread notifications
                                </p>
                            </div>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-1 hover:bg-slate-100 rounded"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Action Buttons */}
                        {notifications.length > 0 && (
                            <div className="flex items-center justify-between px-4 py-2 border-b">

                                {unreadCount > 0 ? (
                                    <button
                                        onClick={handleMarkAllRead}
                                        disabled={loading}
                                        className="text-xs text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50"
                                    >
                                        <CheckCheck
                                            size={14}
                                            className="inline mr-1"
                                        />
                                        Mark all as read
                                    </button>
                                ) : (
                                    <span className="text-xs text-slate-400">
                                        All caught up
                                    </span>
                                )}

                                <button
    type="button"
    onClick={handleDeleteAll}
    disabled={deletingAll}
    className="text-xs text-rose-600 hover:text-rose-800 font-medium disabled:opacity-50 cursor-pointer"
>
    <Trash2 size={14} className="inline mr-1" />
    {deletingAll ? "Deleting..." : "Delete All"}
</button>
                            </div>
                        )}

                        {/* Notification List */}
                        <div className="max-h-96 overflow-y-auto">

                            {notifications.length === 0 ? (
                                <div className="p-8 text-center">
                                    <Bell
                                        className="mx-auto text-slate-300 mb-2"
                                        size={28}
                                    />

                                    <p className="text-sm text-slate-500">
                                        No notifications yet
                                    </p>
                                </div>
                            ) : (
                                notifications.map((item) => (
                                    <div
                                        key={item._id}
                                        className={`flex items-start gap-3 p-4 border-b transition ${
                                            !item.isRead
                                                ? "bg-indigo-50/50"
                                                : "bg-white"
                                        }`}
                                    >
                                        {/* Notification Content */}
                                        <button
                                            onClick={() =>
                                                !item.isRead &&
                                                handleMarkRead(item._id)
                                            }
                                            className="flex flex-1 gap-3 text-left min-w-0"
                                        >
                                            {!item.isRead && (
                                                <span className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                                            )}

                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {item.title}
                                                </p>

                                                <p className="text-xs text-slate-600 mt-1">
                                                    {item.message}
                                                </p>

                                                <p className="text-[11px] text-slate-400 mt-2">
                                                    {formatDate(item.createdAt)}
                                                </p>
                                            </div>
                                        </button>

                                        {/* Individual Delete */}
                                        <button
    type="button"
    onClick={(e) => {
        e.stopPropagation();
        handleDelete(item._id);
    }}
    disabled={deletingId === item._id}
    title="Delete notification"
    aria-label="Delete notification"
    className="relative z-10 p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition shrink-0 disabled:opacity-50 cursor-pointer"
>
    <Trash2 size={16} />
</button>
                                    </div>
                                ))
                            )}

                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default NotificationBell;
