import  { useReducer, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const initialState = "";

const MessageCounterApp = () => {
const reducer = (state, action) => {
  switch (action.type) {
    case "SET_MESSAGE":
      return action.payload;

    case "RESET_MESSAGE":
      return "";

    default:
      return state;
  }
};
  const [message, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState(""); 

  return (
    <>
      <Header />

      <main className="container mx-auto p-5 text-center">
        <h1 className="text-3xl font-bold mb-6">Message Counter App (useReducer)</h1>

        <input
          type="text"
          className="border p-2 rounded w-2/3 mb-4"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)} 
        />

        <div className="space-x-4">
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded"
            onClick={() => dispatch({ type: "SET_MESSAGE", payload: input })} 
            disabled={input.length===0} 
          >
            Set Message
          </button>

          <button
            className="px-4 py-2 bg-gray-500 text-white rounded"
            onClick={() => {
              dispatch({ type: "RESET_MESSAGE" }) 
              setInput("");
            }}
          >
            Reset Message
          </button>
        </div>

        <p className="mt-6 text-xl font-semibold">
          Current Message: <span className="text-indigo-600">{message || "No message yet"}</span>
        </p>
      </main>

      <Footer />
    </>
  );
};

export default MessageCounterApp;
