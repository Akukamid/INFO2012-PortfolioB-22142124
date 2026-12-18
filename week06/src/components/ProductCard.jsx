function ProductCard({ title, category, stock, availabilityStatus }) {
  const isBeauty = category === 'beauty';
  const isLowStock = availabilityStatus === 'Low Stock';

  return (
    <div className={`product-card ${isBeauty ? 'beauty' : 'fragrances'}`}>
      <h3>{title}</h3>
      <span className="stock product-stock">Stock: {stock}</span>

      {isBeauty ? (
        <span className="badge beauty">Beauty</span>
      ) : (
        <span className="badge fragrances">Fragrances</span>
      )}

      {isLowStock && <span className="badge lowstock">Low Stock</span>}
    </div>
  );
}

export default ProductCard;
