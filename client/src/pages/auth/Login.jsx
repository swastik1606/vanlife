import { Link } from 'react-router-dom'

export default function Register() {
    return (
        <div className="login-div">
            <h2>Sign in to your account!</h2>
            <form id="login-form">
                <input type="text" id="email" name="email" placeholder="Email" />
                <input type="password" id="password" name="password" placeholder="Password" />
                <button type="submit" id="submit-btn">Sign in</button>
            </form>
            <p>Don't have an account? <Link to='/register'>Register here</Link></p>
        </div>
    )
}