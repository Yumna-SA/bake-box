import ProductCard from './ProductCard';
import { products } from '../../data/products.js';

function ProductSection() {
  if (products.length === 0) {
    return (
      <section className="products" id="shop">
        <h2>Fresh from the oven</h2>
        <p>No products today. Come back tomorrow!</p>
      </section>
    );
  }

  return (
    <section className="products" id="shop">
      <h2>Fresh from the oven</h2>
      <div className="card-row">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;