function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-30 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-2"
      >
        <div className="bg-white p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-64 w-auto object-contain"
          />
        </div>

        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                {product.category}
              </span>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-700 text-lg font-bold px-2 cursor-pointer"
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
              {product.title}
            </h2>

            {product.rating && (
              <p className="text-xs font-semibold text-amber-600 mt-2">
                ★ {product.rating.rate} ({product.rating.count} reviews)
              </p>
            )}

            <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed max-h-40 overflow-y-auto">
              {product.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-2xl font-black text-slate-900">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={onClose}
              className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;