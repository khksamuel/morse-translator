import styles from "./IoContainer.module.scss";
import Inputbox from "../Inputbox/Inputbox";
import Outputbox from "../Outputbox/Outputbox";

const IoContainer = () => {
  return (
    <div className={styles.IoContainer}>
        <Inputbox />
        <Outputbox />
    </div>
  );
}

export default IoContainer;