import styles from "./Inputbox.module.scss";
import detectLanguage from "../../utils/detectLanguage";
import translate from "../../utils/translate";

const Inputbox = () => {
  return (
    <>
      <div className={styles.InputboxContainer}>
        <h2>Input</h2>
        <textarea
          className={styles.Inputbox}
          onChange={(event) => {
            const inputText = event.target.value;
            const language = detectLanguage(inputText);
            const translatedText = translate(language, inputText);
            localStorage.setItem("translatedText", translatedText);
            window.dispatchEvent(new Event("translatedTextUpdated"));
          }}
        ></textarea>
      </div>
    </>
  );
};

export default Inputbox;
