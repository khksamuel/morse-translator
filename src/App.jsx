import { useEffect } from "react";
import "./App.css";
import IoContainer from "./components/IoContainer/IoContainer";

function App() {
  useEffect(() => {
    // clear the translated text in localStorage when the app mounts
    localStorage.setItem("translatedText", "");
    // notify same-tab listeners (Outputbox) to update
    window.dispatchEvent(new Event("translatedTextUpdated"));
  }, []);

  return (
    <div className="App">
      <h1 className="App-title">Morse Translator</h1>
      <IoContainer />
    </div>
  );
}

export default App;
