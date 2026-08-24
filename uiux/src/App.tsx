import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-white w-full h-100">
        <div className="p-3 m-3 bg-amber-500">
          <h1 className="bg-neutral-500">Hello Portfolio App</h1>
        </div>
      </div>
    </>
  );
}

export default App;
