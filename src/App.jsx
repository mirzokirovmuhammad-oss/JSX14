import { useState } from "react";
import Login from "./Components/Login/Login";
import Twitter from "./Components/Twitter/Twitter";
import Login2 from "./Components/Login2/Login2";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showLogin2, setShowLogin2] = useState(false);

  return (
    <>
      {/* 1-MUHIM QADAM: setShowLogin2 ni prop sifatida uzatamiz */}
      <Twitter setShowLogin2={setShowLogin2} />

      <button
        onClick={() => setShowLogin(true)}
        className="btn10"
      >
        <p>Sign up with phone or email</p>
      </button>

      {showLogin && <Login />}

      {/* showLogin2 true bo'lsa Login2 chiqadi */}
      {showLogin2 && <Login2 />} 
    </>
  );
}

export default App;