import { useState } from 'react';
import {loginUser} from "../../lib/api.js"
import { useNavigate } from 'react-router-dom';

 function Login() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

   async function handleUserLogin () {
    console.log("Logging in user")

    const userDetails = {
        email,
        password
    };
    console.log("Login user credentials: ", userDetails)

    try {
        const response = await loginUser(userDetails)
        console.log("Response in Login", response)
        console.log("Response.ok",response.ok)

        if (!response.ok) {
            // work on proper feedback
            console.log("Wrong credentials")
        } else {
            navigate("/home")
        }
    } catch (err) {
        console.error(err);
    }
   };




    return (
        <>
            <div className='login-container'>
                <h1>Login</h1>
                <form onSubmit={(e) => {
                    e.preventDefault();
                    handleUserLogin()
                }}>
                    <label> Email : 
                        <input type="email" id='email' required value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </label>
                    <label> Password :
                        <input type="password" id='password' required value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </label>

                        <button type="submit">Submit</button>
                </form>
            </div>
        </>
    )

}

export default Login;