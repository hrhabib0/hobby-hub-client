import React, { use, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const SignUp = () => {
    const { createUser, setUser, updateUser, googleSignIn } = use(AuthContext);
    const [errorMessage, setErrorMessage] = useState('')
    const [success, setSuccess] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()
    const handleRegister = (event) => {
        event.preventDefault()
        const name = event.target.name.value;
        const email = event.target.email.value;
        const photo = event.target.photo.value;
        const password = event.target.password.value

        setErrorMessage('');
        setSuccess(false)

        createUser(email, password)
            .then(result => {
                const user = result.user
                updateUser({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo })
                        Swal.fire({
                            title: 'Success!',
                            text: `${result.user.displayName || 'User'} login successfully!`,
                            icon: 'success',
                            confirmButtonText: 'Ok'
                        })
                        navigate('/')
                    })
                    .catch(error => {
                        // console.log(error)
                        Swal.fire({
                            title: 'error!',
                            text: error.message || "something went wrong",
                            icon: 'error',
                            confirmButtonText: 'Ok'
                        })
                    })

            })
            .catch(error => {
                // console.log(error)
                Swal.fire({
                    title: 'error!',
                    text: error.message || "something went wrong",
                    icon: 'error',
                    confirmButtonText: 'Ok'
                })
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

    return (
        <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl my-10">
            <h1 className="text-5xl font-bold text-center">Sign Up now!</h1>
            <div className="card-body">
                <form className="fieldset" onSubmit={handleRegister}>
                    {/* user name */}
                    <label className="label">Name</label>
                    <input type="text" className="input" name='name' placeholder="Name" />
                    {/* user's email */}
                    <label className="label">Email</label>
                    <input type="email" className="input" name='email' placeholder="Email" />
                    {/* user's photo */}
                    <label className="label">Photo URL</label>
                    <input type="url" className="input" name='photo' placeholder="Photo URL" />
                    {/* password field */}
                    <label className="label">Password</label>
                    <div className='relative'>
                        <input type={showPassword ? 'text' : 'password'} className="input" name='password' placeholder="Password" minLength="6" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}" title="Must be more than 6 characters, including number, lowercase letter, uppercase letter" />
                        <button type='button' onClick={() => setShowPassword(!showPassword)} className='btn btn-xs absolute top-2 right-6'>
                            {
                                showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
                            }
                        </button>
                    </div>

                    <button type='submit' className="btn btn-neutral mt-4">Sign Up</button>

                </form>

                {
                    errorMessage && <p className='text-red-500'>{errorMessage}</p>
                }
                {
                    success && <p className='text-green-500'>Successfully logged in..</p>
                }
                <div>
                    <Link className='btn btn-soft btn-secondary p-3 w-full' onClick={handleGoogleLogIn}>Sign Up with Google</Link>
                </div>
                <div>
                    <p className='text-xl'>Already have an account? <Link to={'/sign-in'} className='text-red-500'>Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default SignUp;