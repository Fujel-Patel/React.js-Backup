import { useState } from "react";

export function Signup() {
    const [fullname, setFullname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            newErrors.email = "Please enter a valid email address.";
        }
        if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters long.";
        }
        if (password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }
        if (!fullname.trim()) {
            newErrors.fullname = "Full name is required.";
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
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
    };

    const handleChange = (field) => (e) => {
        const value = e.target.value;
        if (field === 'fullname') setFullname(value);
        else if (field === 'email') setEmail(value);
        else if (field === 'password') setPassword(value);
        else if (field === 'confirmPassword') setConfirmPassword(value);

        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    return (
        <div className="flex flex-col items-center w-96 mx-auto mt-10">
            <h1 className="font-bold text-4xl mb-6">Sign Up</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
                <div>
                    <input
                        className={`border-2 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                            errors.fullname ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="text"
                        value={fullname}
                        onChange={handleChange('fullname')}
                        placeholder="Enter your full name"
                        required
                    />
                    {errors.fullname && <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>}
                </div>
                <div>
                    <input
                        className={`border-2 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                            errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="email"
                        value={email}
                        onChange={handleChange('email')}
                        placeholder="Enter your email"
                        required
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                <div>
                    <input
                        className={`border-2 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                            errors.password ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="password"
                        value={password}
                        onChange={handleChange('password')}
                        placeholder="Enter your password"
                        required
                    />
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>
                <div>
                    <input
                        className={`border-2 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                            errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="password"
                        value={confirmPassword}
                        onChange={handleChange('confirmPassword')}
                        placeholder="Confirm your password"
                        required
                    />
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                    {isLoading ? 'Signing Up...' : 'Sign Up'}
                </button>
            </form>
            <p className="mt-4 text-center">
                Already have an account? <a href="/" className="text-blue-500 hover:underline">Login</a>
            </p>
        </div>
    );
}

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            newErrors.email = "Please enter a valid email address.";
        }
        if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters long.";
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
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
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (errors.email) {
            setErrors({ ...errors, email: '' });
        }
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        if (errors.password) {
            setErrors({ ...errors, password: '' });
        }
    };

    return (
        <div className="flex flex-col items-center w-96 mx-auto mt-10">
            <h1 className="font-bold text-4xl mb-6">Login</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
                <div>
                    <input
                        className={`border-2 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                            errors.email ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="email"
                        value={email}
                        onChange={handleEmailChange}
                        placeholder="Enter your email"
                        required
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                <div>
                    <input
                        className={`border-2 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 ${
                            errors.password ? 'border-red-500' : 'border-gray-300'
                        }`}
                        type="password"
                        value={password}
                        onChange={handlePasswordChange}
                        placeholder="Enter your password"
                        required
                    />
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300"
                >
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>
            </form>
            <p className="mt-4 text-center">
                Don't have an account? <a href="/register" className="text-blue-500 hover:underline">Sign up</a>
            </p>
        </div>
    );
}
