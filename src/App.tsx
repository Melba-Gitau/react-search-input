import React from 'react';
import logo from './logo.svg';
import './App.css';
import Search from './Component/Search';

const sampleProducts = [
  { id: "1", name: "Laptop", description: "High performance laptop" },
  { id: "2", name: "Phone", description: "Latest smartphone" },
  { id: "3", name: "Printer", description: "All-in-one printer" },
  { id: "4", name: "Wireless Mouse", description: "Ergonomic and fast" }
];


function App() {
   const [searchResults, setSearchResults] = React.useState(sampleProducts);

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="text-3xl ">Product Search</h1>
        <Search products={sampleProducts} />
      </header>
     
    </div>
  );
}

export default App;
