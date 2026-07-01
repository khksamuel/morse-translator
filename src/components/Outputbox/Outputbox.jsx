import { useEffect, useState } from "react";
import styles from "./Outputbox.module.scss";

const Outputbox = () => {
  const [value, setValue] = useState(
    () => localStorage.getItem("translatedText") || "",
  );

  useEffect(() => {
    const update = () => setValue(localStorage.getItem("translatedText") || "");
    window.addEventListener("storage", update); // for other tabs/windows
    window.addEventListener("translatedTextUpdated", update); // for same-tab updates
    return () => {
      window.removeEventListener("storage", update);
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
