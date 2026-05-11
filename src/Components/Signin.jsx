import { useState, useContext } from "react";
import { UserContext } from "../Context/UserContext";

function Signin() {
    const { validateUser } = useContext(UserContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const handleLogin = () => {
        let newErrors = {};
        if (!email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Email is invalid";
        }
        if (!password) {
            newErrors.password = "Password is required";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        const user = validateUser(email, password);

        if (user) {
            alert("Login Successful ✅ Welcome, " + user.username);
            setErrors({});
        } else {
            setErrors({ general: "Invalid Email or Password ❌" });
        }
    };

    return (
        <div className='flex flex-col items-center justify-center h-full p-8'>
            <h1 className="text-white font-bold text-4xl mb-2">Sign in</h1>
            <p className="text-white/80 mb-8">or use your account</p>
            
            <div className='w-full max-w-sm space-y-4'>
                <div className='flex flex-col'>
                    <input className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 p-3 placeholder:text-gray-500'
                        placeholder='Email'
                        type="email"
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors({ ...errors, email: "", general: "" });
                        }}
                    />
                    {errors.email && <span className='text-red-300 text-xs mt-1 ml-1'>{errors.email}</span>}
                </div>

                <div className='flex flex-col'>
                    <input className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 p-3 placeholder:text-gray-500'
                        placeholder='Password'
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            setErrors({ ...errors, password: "", general: "" });
                        }}
                    />
                    {errors.password && <span className='text-red-300 text-xs mt-1 ml-1'>{errors.password}</span>}
                </div>

                {errors.general && <div className='text-red-300 text-sm text-center font-semibold'>{errors.general}</div>}

                <button className='w-full text-white/80 hover:text-white text-sm cursor-pointer transition-colors'>
                    Forget Your Password?
                </button>

                <button className='w-full border-white text-white border-1 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all px-10 py-3 rounded-3xl cursor-pointer font-semibold'
                    onClick={handleLogin}>
                    SIGN IN
                </button>
            </div>
        </div>
    );
}

export default Signin;