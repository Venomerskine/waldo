
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createUser, claimGuestSession } from "../../lib/api.js";

function SignUp() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleCreateUser(e) {
        e.preventDefault();

        setError("");
        setLoading(true);

        const userDetails = {
            email,
            password
        };

        try {
            // 1. Create account and automatically authenticate
            const response = await createUser(userDetails);

            console.log("Account created:", response);

            // 2. Retrieve pending guest session
            const guestToken = sessionStorage.getItem("guestToken");

            // 3. Claim guest session if one exists
            if (guestToken) {
                try {
                    const claimResponse = await claimGuestSession(guestToken);

                    console.log("Guest session successfully claimed", claimResponse);

                    // 4. Remove token only after successful claim
                    sessionStorage.removeItem("guestToken");

                } catch (claimError) {
                    console.error("Guest session claim failed:", claimError);

                    setError("Your account was created, but we couldn't claim your guest session. Please try again later.");

                    return 
                }
            }

            // 5. Navigate home
            navigate("/home");

        } catch (err) {
            console.error("Registration error:", err);
            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="signup-container">
            <h1>Sign Up</h1>

            <form onSubmit={handleCreateUser}>
                <label>
                    Email:
                    <input
                        type="email"
                        id="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </label>

                <label>
                    Password:
                    <input
                        type="password"
                        id="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Sign Up"}
                </button>
            </form>
        </div>
    );
}

export default SignUp;
