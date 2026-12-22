import { useState } from 'react';
import {claimGuestSession, loginUser} from "../../lib/api.js"
import { useNavigate } from 'react-router-dom';

 function Login() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState("")
    const [claimError, setClaimError] = useState("")
    const [loading, setLoading] = useState(false)

   async function handleUserLogin (e) {
    e.preventDefault();

    setError("")
    setClaimError("")
    setLoading(true)


    console.log("Logging in user")

    const userDetails = {
        email,
        password
    };



    try {
        const response = await loginUser(userDetails)

        console.log("Login Succesful: ", response)

        const guestToken = sessionStorage.getItem("guestToken");

        if(guestToken) {
            try {
                const claimResponse = await claimGuestSession(guestToken);

                console.log("Guest session succesfully claimed", claimResponse);

                sessionStorage.removeItem("guestToken");
            } catch(claimError) {
                console.error("Guest session claim failed: ", claimError)
                setClaimError("Login successful, but we couldn't claim your guest session. Please try again later.");

                return;
            }
        }

        navigate("/home")

    } catch (err) {
        console.error("Login error: ", err);
        setError(err.message);

    } finally {
        setLoading(false)
    }
   };




    return (
        <>
            <div className='login-container'>
                <h1>Login</h1>

                <form onSubmit={handleUserLogin}>

                    <label> Email : 
                        <input type="email" id='email' required value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </label>

                    <label> Password :
                        <input type="password" id='password' required value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </label>

                    {error && (
                        <p className='error-message'>{error}</p>
                    )}

                    {claimError && (
                        <p className='error-message'>{claimError}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in ..." : "Login"}
                    </button>
                </form>
            </div>
        </>
    )

}

export default Login;