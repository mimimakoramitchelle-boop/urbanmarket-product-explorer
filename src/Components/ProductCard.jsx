function ProductCard({ product, onSelectProduct }) {
  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 flex flex-col justify-between cursor-pointer"
    >
      <div className="bg-white p-6 h-52 flex items-center justify-center border-b border-slate-100">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-40 w-auto object-contain"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full mb-2">
            {product.category}
          </span>
          <h2 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
            {product.title}
          </h2>
          <p className="text-xs text-slate-500 line-clamp-2 mt-1.5 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
          <span className="text-lg font-black text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs font-bold text-blue-600">
            View Details &rarr;
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;