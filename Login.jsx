import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    function handleSubmit(e) {

        e.preventDefault();

        setError("");

        // Empty field validation

        if (email.trim() === "" || password === "") {

            setError("Please fill in all fields");
            return;

        }

        // Email validation

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.trim())) {

            setError("Please enter a valid email address");
            return;

        }

        // Password validation

        if (password.length < 6) {

            setError("Password must contain at least 6 characters");
            return;

        }


        setLoading(true);

        axios.post("http://localhost:5000/login", {

            email: email.trim(),
            password: password

        })

        .then((response) => {

            if (response.data.success) {

                navigate("/dashboard");

            }

            else {

                setError(response.data.message);

            }

        })

        .catch((err) => {

            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        })

        .finally(() => {

            setLoading(false);

        });

    }

    return (

        <div className="login-container">

            <div className="login-card">

                <div className="brand">

                    <h1>PRADS<span>FITNESS</span></h1>

                    <p>DISCOVER YOUR STRENGTH</p>

                </div>

                <div className="login-heading">

                    <h2>Welcome Back!</h2>

                    <p>Login to continue your fitness journey.</p>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                    </div>

                    <div className="form-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                    </div>

                    {error && (

                        <p className="error-message">
                            {error}
                        </p>

                    )}

                    <button type="submit" disabled={loading}>

                        {loading ? "LOGGING IN..." : "LOGIN"}

                    </button>

                </form>

                <div className="login-footer">

                    <p>Believe in yourself. Stay strong.</p>

                    <h4>© 2026 PRADSFITNESS</h4>

                </div>

            </div>

        </div>

    );

}

export default Login;