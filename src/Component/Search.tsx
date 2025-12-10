import React, { useState } from "react";
import '../index.css';
import '../App.css';

type Product = {
  id: string;
  name: string;
};

type ProductSearchProps = {
  products: Product[];
};

const Search: React.FC<ProductSearchProps> = ({ products }) => {
  const [query, setQuery] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-4 max-w-md mx-auto">
    <input
  type="text"
  placeholder="Search product..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  className="w-full px-4 py-2 border border-gray-300 rounded mb-4 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
/>


      <ul className="space-y-2">
        {filteredProducts.map((product) => (
          <li
            key={product.id}
            className="p-2 border rounded  hover:bg-gray-100"
          >
            {product.name}
          </li>
        ))}

        {filteredProducts.length === 0 && query !== "" && (
          <li className="text-gray-500 text-sm">No products found</li>
        )}
      </ul>
    </div>
  );
};

export default Search;
           