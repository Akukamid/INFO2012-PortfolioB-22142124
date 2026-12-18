import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import ProductStats from './components/ProductStats.jsx';
import './App.css';

const PRODUCTS = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    category: 'beauty',
    stock: 5,
    availabilityStatus: 'In Stock',
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    category: 'beauty',
    stock: 34,
    availabilityStatus: 'In Stock',
  },
  {
    id: 3,
    title: 'Powder Canister',
    category: 'beauty',
    stock: 89,
    availabilityStatus: 'In Stock',
  },
  {
    id: 4,
    title: 'Red Lipstick',
    category: 'beauty',
    stock: 91,
    availabilityStatus: 'In Stock',
  },
  {
    id: 5,
    title: 'Calvin Klein CK One',
    category: 'fragrances',
    stock: 29,
    availabilityStatus: 'Low Stock',
  },
  {
    id: 6,
    title: 'Chanel Coco Noir Eau De',
    category: 'fragrances',
    stock: 58,
    availabilityStatus: 'Low Stock',
  },
];

function App() {
  const beautyProducts = PRODUCTS.filter(product => product.category === 'beauty');
  const sortedProducts = PRODUCTS.slice().sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className="app">
      <Header title="Product Directory" />
      <main>
        <ProductStats products={PRODUCTS} />

        <section aria-labelledby="all-products-heading">
          <h2 id="all-products-heading">All Products</h2>
          <ProductList products={PRODUCTS} />
        </section>

        <section aria-labelledby="beauty-products-heading">
          <h2 id="beauty-products-heading">Beauty Products</h2>
          <ProductList products={beautyProducts} />
        </section>

        <section aria-labelledby="sorted-products-heading">
          <h2 id="sorted-products-heading">Products A–Z</h2>
          <ProductList products={sortedProducts} />
        </section>
      </main>
    </div>
  );
}

export default App;
