import { useState } from 'react';
import {loginUser} from "../../lib/api.js"

 function Login() {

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
        await loginUser(userDetails)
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