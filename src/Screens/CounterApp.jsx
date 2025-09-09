import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const CounterApp = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />

      <main className="container mx-auto p-5 text-center">
        <h1 className="text-3xl font-bold mb-6">Counter App (useState)</h1>

        <div className="bg-white p-8 rounded shadow-md inline-block">
          <p className="text-4xl font-semibold mb-4">{count}</p>

          <div className="space-x-4">
            <button
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
              onClick={() => setCount(prev => prev + 1)}
            >
              Increment
            </button>

            <button
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              onClick={() => count <= 0 ? setCount(0) : setCount(prev => prev - 1)}
            >
              Decrement
            </button>

            <button
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
              onClick={() => setCount(0)}
            >
              Reset
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default CounterApp;
