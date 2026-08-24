import react from "react";
import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-white w-full h-100">
        <div className="p-3   bg-amber-500 flex justify-between text-shadow-lg">
          TOP HEADER SECTION
          <div className="bg-neutral-600 p-3 text-shadow-lg rounded-2xl">
            div1
          </div>
          <hr />
          <div className="bg-neutral-700 p-3 text-shadow-lg rounded-2xl">
            div2
          </div>
        </div>

        <section className="bg-purple-400">
          <div className="grid grid-flow-row-dense grid-cols-3 grid-rows-3 ...">
            <div className="col-span-2">01</div>
            <div className="col-span-2">02</div>
            <div>03</div>
            <div>04</div>
            <div>05</div>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
