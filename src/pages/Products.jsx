import { Link } from "react-router-dom";

const Products = () => {
  const products = [
    { id: 1, name: "Smartphone" },
    { id: 2, name: "Laptop" },
    { id: 3, name: "Headphones" },
  ];

  return (
    <div className="page">
      <h1>Products</h1>
      <p>Select a product to view details:</p>

      <ul className="product-list">
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/products/${p.id}`}>{p.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;