import { useState } from "react";

const products = [
  { id: 1, name: "Travel mug", description: "Insulated stainless-steel mug.", price: 24 },
  { id: 2, name: "Desk lamp", description: "Dimmable lamp with warm light.", price: 39 },
];

function Modal({ title, children, footer, onClose }) {
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div>
        <h2 id="modal-title">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close preview">×</button>
      </div>
      <div>{children}</div>
      {footer && <div>{footer}</div>}
    </div>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const selectedProduct = products.find((product) => product.id === selectedId) ?? null;

  return (
    <main>
      <h1>Product previews</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — €{product.price}{" "}
            <button type="button" onClick={() => setSelectedId(product.id)}>Preview</button>
          </li>
        ))}
      </ul>

      {selectedProduct && (
        <Modal
          title={selectedProduct.name}
          onClose={() => setSelectedId(null)}
          footer={
            <button type="button" onClick={() => setSelectedId(null)}>
              Add to shortlist
            </button>
          }
        >
          <p>{selectedProduct.description}</p>
          <p>Price: €{selectedProduct.price}</p>
        </Modal>
      )}
    </main>
  );
}
