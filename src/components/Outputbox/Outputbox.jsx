import { useEffect, useState } from "react";
import styles from "./Outputbox.module.scss";

const Outputbox = () => {
  const [value, setValue] = useState(
    () => localStorage.getItem("translatedText") || "",
  );

  useEffect(() => {
    // define update function to set the value state to the current translated text in localStorage
    const update = () => setValue(localStorage.getItem("translatedText") || "");
    // add event listener for the "translatedTextUpdated" event to call the update function
    window.addEventListener("translatedTextUpdated", update);
    return () => {
        // remove the event listener when the component unmounts
        // note: when the setvalue function is called, 
        // which will trigger a re-render of the component
        // and a new event listener will be added, so we need to remove the old one to avoid memory leaks      
        window.removeEventListener("translatedTextUpdated", update);
    };
  }, []);

  return (
    <>
      <div className={styles.OutputboxContainer}>
        <h2>Output</h2>
        <textarea readOnly className={styles.Outputbox} value={value} />
      </div>
    </>
  );
};

export default Outputbox;
