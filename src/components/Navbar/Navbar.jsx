import { Link } from 'react-router-dom';
import styles from './navbar.module.css';

function Navbar() {
    return (
        <div className={styles.navbar}>
            <p>Busy Buy</p>
            <div className={styles.navbar_links}>
                <p>Home</p>
                <p>Orders</p>
                <p>Cart</p>
                <p>Sign In</p>
                {/* <Link to="/">Home</Link>
                <Link to="/signin">Sign In</Link> */}
            </div>
        </div>
    )
}

export default Navbar;