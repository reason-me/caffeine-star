import { useState, useEffect } from "react";
import Onboarding from "./pages/Onboarding";
import Main from "./pages/Main";
import { loadState, saveState } from "./utils/storage";

export default function App() {
  const [constellation, setConstellation] = useState(null);

  useEffect(() => {
    const saved = loadState();
    if (saved?.constellation) {
      setConstellation(saved.constellation);
    }
  }, []);

  function handleSelect(c) {
    setConstellation(c);
    const current = loadState() || {};
    saveState({ ...current, constellation: c });
  }

  function handleChange() {
    setConstellation(null);
  }

  return (
    <div className="min-h-screen" style={{ background: "#05080f" }}>
      {constellation ? (
        <Main constellation={constellation} onChangeConstellation={handleChange} />
      ) : (
        <Onboarding onSelect={handleSelect} />
      )}
    </div>
  );
}
