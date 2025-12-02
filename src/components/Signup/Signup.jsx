import { Link } from 'react-router-dom';
import styles from './signup.module.css';
export default function Signup() {
    return (
        <div className={styles.signup}>
            <h1>Sign Up</h1>
            <form>
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <button type="submit">Signup</button>
                {/* <p>Already have an account? <Link to="/signin">Sign In</Link></p> */}
            </form>
        </div>        
    )
}