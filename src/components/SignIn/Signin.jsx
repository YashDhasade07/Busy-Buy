import { Link } from 'react-router-dom';
import styles from './signin.module.css';
export default function SignIn() {
    return (
        <div className={styles.signup}>
            <h1>Sign In</h1>
            <form>
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <button type="submit">Sign In</button>
                {/* <p>Already have an account? <Link to="/signin">Sign In</Link></p> */}
            </form>
        </div>
    )
}