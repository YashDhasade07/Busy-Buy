import styles from '../home.module.css';
export default function Search() {
    return (
        <div>
            <input className={styles.search_input} type="text" placeholder="Search By Name" />
        </div>
    )
}