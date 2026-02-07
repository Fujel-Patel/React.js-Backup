import { useState } from "react";

export function Signup() {
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        setIsLoading(true);
        try {
            const response = await fetch("http://localhost:1337/api/auth/local/register", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: fullname, email, password })
            });
            const data = await response.json();
            if (response.ok) {
                alert("Sign-up successful");
            } else {
                alert(data.message || "Sign-up failed");
            }
        } catch (error) {
            console.log("Error in sign-up", error);
            alert("Error in sign-up");
        } finally {
            setIsLoading(false);
        }
    }
    return (
        <>
            <div className="flex flex-col items-center w-96 animate-fade-in">
                <h1 className="font-bold text-4xl my-3 animate-slide-down">Sign-Up</h1>
                <form onSubmit={handleSubmit}
                    className="flex flex-col py-2 gap-2 animate-slide-up"
                >
                    <input
                        className="border-2 border-gray-500 rounded-lg px-2 p-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent transition-all duration-300 hover:border-blue-500"
                        type="text"
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder="Enter your name"
                        aria-label="Full name"
                        required
                    />
                    <input
                        className="border-2 border-gray-500 rounded-lg px-2 p-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent transition-all duration-300 hover:border-blue-500"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        aria-label="Email"
                        required
                    />
                    <input
                        className="border-2 border-gray-500 rounded-lg px-2 p-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent transition-all duration-300 hover:border-blue-500"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        aria-label="Password"
                        required
                    />
                    <input
                        className="border-2 border-gray-500 rounded-lg px-2 p-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent transition-all duration-300 hover:border-blue-500"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm your password"
                        aria-label="Confirm password"
                        required
                    />
                    <button type="submit" disabled={isLoading}
                </form>
                <div className="text-xl pb-2">If already have an account?<a className="text-blue-600" href="/">Sign-In </a></div>
            </div>
        </>
    )
}

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const response = await fetch("http://localhost:1337/api/auth/local", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: email, password })
            });
            const data = await response.json();
            if (response.ok) {
                alert("Login successful");
            } else {
                alert(data.message || "Login failed");
            }
        } catch (error) {
            console.log("Error in login", error);
            alert("Error in login");
        } finally {
            setIsLoading(false);
        }
    }
    return (
        <>
            <div className="flex flex-col items-center w-96 animate-fade-in">
                <h1 className="font-bold text-4xl my-3 animate-slide-down">Login</h1>
                <form onSubmit={handleSubmit}
                    className="flex flex-col py-2 gap-2 animate-slide-up"
                >
                    <input
                        className="border-2 border-gray-500 rounded-lg px-2 p-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        aria-label="Email"
                        required
                    />
                    <input
                        className="border-2 border-gray-500 rounded-lg px-2 p-3 w-72 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        aria-label="Password"
                        required
                    />
                    <button type="submit" disabled={isLoading}
                        className="active:bg-green-400 delay-100 border-2 border-gray-800 rounded-lg text-gray-300 bg-blue-500 font-bold w-20 p-2 disabled:opacity-50"
                    >{isLoading ? 'Logging in...' : 'Login'}</button>
                </form>
                <div className="text-xl pb-2">Create New Account?<a className="text-blue-600" href="/register">Sign-Up </a></div>
            </div>
        </>
    )
}
