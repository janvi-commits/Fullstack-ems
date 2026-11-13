import { CheckCheck, Trash2, X } from "lucide-react";

const NotificationHeader = ({
    unreadCount,
    hasNotifications,
    loading,
    deletingAll,
    onMarkAllRead,
    onDeleteAll,
    onClose
}) => {
    return (
        <>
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
                    type="button"
                    onClick={onClose}
                    className="p-1 hover:bg-slate-100 rounded"
                >
                    <X size={18} />
                </button>
            </div>

            {/* Action Buttons */}
            {hasNotifications && (
                <div className="flex items-center justify-between px-4 py-2 border-b">

                    {unreadCount > 0 ? (
                        <button
                            type="button"
                            onClick={onMarkAllRead}
                            disabled={loading}
                            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium disabled:opacity-50"
                        >
                            <CheckCheck size={14} className="inline mr-1" />
                            Mark all as read
                        </button>
                    ) : (
                        <span className="text-xs text-slate-400">
                            All caught up
                        </span>
                    )}

                    <button
                        type="button"
                        onClick={onDeleteAll}
                        disabled={deletingAll}
                        className="text-xs text-rose-600 hover:text-rose-800 font-medium disabled:opacity-50"
                    >
                        <Trash2 size={14} className="inline mr-1" />
                        {deletingAll ? "Deleting..." : "Delete All"}
                    </button>
                </div>
            )}
        </>
    );
};

export default NotificationHeader;