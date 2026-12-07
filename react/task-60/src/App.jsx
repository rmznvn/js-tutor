import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Notebook", stock: 2, minimum: 5 },
  { id: 2, name: "Pen set", stock: 8, minimum: 4 },
  { id: 3, name: "Desk mat", stock: 0, minimum: 3 },
];

export default function App() {
  const [products, setProducts] = useState(initialProducts);

  function changeStock(productId, delta) {
    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, stock: Math.max(0, product.stock + delta) }
          : product,
      ),
    );
  }

  function restockLowProducts() {
    setProducts((current) =>
      current.map((product) =>
        product.stock < product.minimum
          ? { ...product, stock: product.minimum }
          : product,
      ),
    );
  }

  const lowStockCount = products.filter(
    (product) => product.stock < product.minimum,
  ).length;

  return (
    <main>
      <h1>Stock adjustment</h1>
      <p>{lowStockCount} product(s) below minimum</p>
      <button type="button" onClick={restockLowProducts} disabled={lowStockCount === 0}>
        Restock all to minimum
      </button>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong>: {product.stock} (minimum {product.minimum}){" "}
            <button type="button" disabled={product.stock === 0}
              onClick={() => changeStock(product.id, -1)}>−1</button>
            <button type="button" onClick={() => changeStock(product.id, 1)}>+1</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
