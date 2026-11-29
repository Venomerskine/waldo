import { useState } from "react";

import {creatUser} from "../../lib/api.js"

 function SignUp() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleCreatUser () {
        console.log("Creating user");
        

        const userDetails = {
            email,
            password
        }

        console.log("userDetails", userDetails)

        try {
            await creatUser(userDetails)
        }catch(err){
            console.error(err)
        }
    }

    return (
        <>
            <div className='signup-container'>
                <h1>Sign Up</h1>
                <form onSubmit={(e) => {
                    e.preventDefault();
                    handleCreatUser();
                }}>
                    <label> Email : 
                        <input type="email" id="email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
                    </label>
                    <label> Password :                     
                        <input type="password" id="password" required value={password} onChange={(e) => setPassword(e.target.value)}/>
                    </label>

                        <button type="submit">Submit</button>
                </form>
            </div>
        </>
    )
}

export default SignUp