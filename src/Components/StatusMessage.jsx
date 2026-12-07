function StatusMessage({ type, message, onAction, actionLabel }) {
  if (type === "loading") {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-sm font-bold text-slate-700">{message}</p>
      </div>
    );
  }

  if (type === "error") {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-10 text-center">
        <p className="text-base font-extrabold text-rose-800">Something went wrong</p>
        <p className="text-sm text-rose-600 mt-1">{message}</p>
        {onAction && (
          <button
            onClick={onAction}
            className="mt-4 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
      <p className="text-base font-bold text-slate-800">No products found</p>
      <p className="text-sm text-slate-500 mt-1">{message}</p>
      {onAction && (
        <button
          onClick={onAction}
          className="mt-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default StatusMessage;