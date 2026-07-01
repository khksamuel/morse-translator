import { useEffect, useState } from 'react';
import styles from './Outputbox.module.scss';

const Outputbox = () => {
    const [value, setValue] = useState(() => localStorage.getItem('translatedText') || '');

    useEffect(() => {
        const update = () => setValue(localStorage.getItem('translatedText') || '');
        window.addEventListener('storage', update); // for other tabs/windows
        window.addEventListener('translatedTextUpdated', update); // for same-tab updates
        return () => {
            window.removeEventListener('storage', update);
            window.removeEventListener('translatedTextUpdated', update);
        };
    }, []);

    return (
        <textarea
            readOnly
            className={styles.textbox}
            value={value}
        />
    );
};

export default Outputbox;