import { Link } from 'react-router-dom'

export default function Register() {
    async function regUser(formData) {
        const user = Object.fromEntries(formData)
        const res = await fetch('/auth/register', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: user.name,
                email: user.email,
                password: user.password
            })
        })
        const data = await res.json()
        console.log(data)
    }

    return (
        <div className="reg-div">
            <h2>Register an account!</h2>
            <form action={regUser} id="reg-form">
                <input type="text" id="name" name="name" placeholder="Name" />
                <input type="text" id="email" name="email" placeholder="Email" />
                <input type="password" id="password" name="password" placeholder="Password" />
                <button type="submit" id="submit-btn">Register</button>
            </form>
            <p>Already have an account? <Link to='/login'>Login in here</Link></p>
        </div>
    )
}