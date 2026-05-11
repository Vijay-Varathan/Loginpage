import bgImage from '../assets/bacimg.jpg';
import { useState, useContext } from 'react';
import { UserContext } from '../Context/UserContext';
import { useNavigate } from 'react-router-dom';

function SignupPage() {
    const { addUser, userExists } = useContext(UserContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
        gender: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" });
        }
    };

    const validate = () => {
        let newErrors = {};
        if (!formData.username.trim()) newErrors.username = "Username is required";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email is invalid";
        }
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }
        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone number must be 10 digits";
        }
        if (!formData.gender) newErrors.gender = "Gender is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = () => {
        if (!validate()) return;

        if (userExists(formData.email)) {
            setErrors({ ...errors, email: "Email already registered! Try logging in." });
            return;
        }

        addUser(formData);
        alert("Signup Successful ✅");
        navigate('/'); // Redirect to login/home
    };


    return (
        <div className='flex overflow-hidden h-screen'>
            <div className="w-1/2 hidden md:block">
                <img src={bgImage} alt='background' className='w-full h-full object-cover' />
            </div>
            <div className='w-full md:w-1/2 h-screen flex flex-col items-center justify-center bg-gradient-to-br from-violet-200 to-orange-500 p-8'>
                <h1 className='text-black text-4xl font-bold mb-8'>Create Account</h1>
                
                <div className='w-full max-w-md space-y-4'>
                    <div className='flex flex-col'>
                        <input className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 p-3 placeholder:text-gray-500'
                            placeholder='Username'
                            type='text'
                            name='username'
                            value={formData.username}
                            onChange={handleChange} />
                        {errors.username && <span className='text-red-600 text-xs mt-1 ml-1'>{errors.username}</span>}
                    </div>

                    <div className='flex flex-col'>
                        <input className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 p-3 placeholder:text-gray-500'
                            placeholder='Email'
                            type='email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange} />
                        {errors.email && <span className='text-red-600 text-xs mt-1 ml-1'>{errors.email}</span>}
                    </div>

                    <div className='flex flex-col'>
                        <input className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 p-3 placeholder:text-gray-500'
                            placeholder='Password'
                            type='password'
                            name='password'
                            value={formData.password}
                            onChange={handleChange} />
                        {errors.password && <span className='text-red-600 text-xs mt-1 ml-1'>{errors.password}</span>}
                    </div>

                    <div className='flex flex-col'>
                        <input className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 p-3 placeholder:text-gray-500'
                            placeholder='Phone Number'
                            type='tel'
                            name='phone'
                            value={formData.phone}
                            onChange={handleChange} />
                        {errors.phone && <span className='text-red-600 text-xs mt-1 ml-1'>{errors.phone}</span>}
                    </div>

                    <div className='flex flex-col'>
                        <select className='text-black border-zinc-200 rounded-lg w-full h-11 bg-zinc-200 px-3 placeholder:text-gray-500'
                            name='gender'
                            value={formData.gender}
                            onChange={handleChange}>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Others">Others</option>
                        </select>
                        {errors.gender && <span className='text-red-600 text-xs mt-1 ml-1'>{errors.gender}</span>}
                    </div>

                    <button className="w-full mt-6 border-white border-1 px-10 text-white hover:scale-105 transition-transform duration-200 cursor-pointer py-3 rounded-3xl bg-black/10 backdrop-blur-sm"
                        onClick={handleSignup}>
                        SIGN UP
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SignupPage;

