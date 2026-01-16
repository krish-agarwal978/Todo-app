 import styles from "./Welcomemsg.module.css";
 const Welcomemsg = () => {
    return (
        <div className={`container text-center ${styles.welcomemsg}`}>
            <h2>Welcome to the Todo App!</h2>
            <p>Manage your tasks efficiently and never miss a deadline.</p>
        </div>
    );  
}

export default Welcomemsg;