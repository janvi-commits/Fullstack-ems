import { Trash2 } from "lucide-react";

const NotificationItem = ({
    item,
    onMarkRead,
    onDelete,
    deletingId,
    formatDate
}) => {
    return (
        <div
            className={`flex items-start gap-3 p-4 border-b transition ${
                !item.isRead
                    ? "bg-indigo-50/50"
                    : "bg-white"
            }`}
        >
            {/* Notification Content */}
            <button
                type="button"
                onClick={() => {
                    if (!item.isRead) {
                        onMarkRead(item._id);
                    }
                }}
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
                onClick={() => onDelete(item._id)}
                disabled={deletingId === item._id}
                title="Delete notification"
                aria-label="Delete notification"
                className="relative z-10 p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition shrink-0 disabled:opacity-50 cursor-pointer"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
};

export default NotificationItem;