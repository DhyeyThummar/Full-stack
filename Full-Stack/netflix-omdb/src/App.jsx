import React from "react";
import Navbar from "./components/navbar/navbar";
import Banner from "./components/banner/banner";
import Row from "./components/row/row";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Banner />

      {/* Example rows (you can add more keywords) */}
      <Row title="Batman Movies" searchTerm="Batman" isLarge />
      <Row title="Marvel Movies" searchTerm="Marvel" />
      <Row title="Comedy Movies" searchTerm="Comedy" />
      <Row title="Romantic Movies" searchTerm="Romance" />
    </div>
  );
}

export default App;
