import React, { use, useRef, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const SignIn = () => {
    const { signInUser, googleSignIn, loading } = use(AuthContext);
    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()
    const location = useLocation()
    // console.log(location)
    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const email = formData.get('email')
        const password = formData.get('password')

        // login user
        signInUser(email, password)
            .then(result => {
                Swal.fire({
                    title: 'Success!',
                    text: `${result.user.displayName || 'User'} login successfully!`,
                    icon: 'success',
                    confirmButtonText: 'Ok'
                })
                if (loading) {
                    return <span className="loading loading-infinity loading-xl"></span>
                } else {
                    navigate(location?.state || '/')
                }


            }).catch(error => {
                // console.log(error)
                Swal.fire({
                    title: 'error!',
                    text: error.message || "something went wrong",
                    icon: 'error',
                    confirmButtonText: 'Ok'
                })
            })
    }
    const emailRef = useRef()
    const handleResetPassword = () => {
        const email = emailRef.current.value;
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert("emain is sent")
            })
            .catch(error => {
                console.log(error)
            })
    }

    const handleGoogleLogIn = () => {
        googleSignIn()
            .then(result => {
                console.log(result)
            }).catch(error => {
                console.log(error)
            })
    }


    // Dynamic title
    // useTitle('Login | Event Gallery')
    return (

        <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl my-10">
            <h1 className="text-5xl font-bold text-center">Login now!</h1>
            <div className="card-body">
                <form className="fieldset" onSubmit={handleLogin}>
                    <label className="label">Email</label>
                    <input type="email" className="input" name='email' placeholder="Email" ref={emailRef} />
                    <label className="label">Password</label>
                    <div className='relative'>
                        <input type={showPassword ? 'text' : 'password'} className="input" name='password' placeholder="Password" minLength="6" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}" title="Must be more than 6 characters, including number, lowercase letter, uppercase letter" />
                        <button type='button' onClick={() => setShowPassword(!showPassword)} className='btn btn-xs absolute top-2 right-6'>
                            {
                                showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
                            }
                        </button>
                    </div>
                    <div onClick={handleResetPassword}><Link className="link link-hover">Forgot password?</Link></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>
                <div>
                    {/* <!-- Google --> */}
                    <button onClick={handleGoogleLogIn} className="w-full btn bg-white text-black border-[#e5e5e5]">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Login with Google
                    </button>
                </div>
                <div>
                    <p className='text-xl'>Don't have account? <Link to={'/sign-up'} className='text-red-500'>Sign UP</Link></p>
                </div>
            </div>
        </div>

    );
};

export default SignIn;