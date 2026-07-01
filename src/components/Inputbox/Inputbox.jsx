import styles from './Inputbox.module.scss';
import detectLanguage from '../../utils/detectLanguage';
import translate from '../../utils/translate';

const Inputbox = () => {

    return (
        <textarea
            className={styles.textbox}
            onChange={(e) => {
                const inputText = e.target.value;
                const language = detectLanguage(inputText);
                const translatedText = translate(language, inputText);
                localStorage.setItem('translatedText', translatedText);
                // notify other components in the same window
                window.dispatchEvent(new Event('translatedTextUpdated'));
            }}
        >
        </textarea>
    );
};

export default Inputbox;