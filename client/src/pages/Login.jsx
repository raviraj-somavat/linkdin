import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthDataContext } from '../context/AuthContext'
import axios from 'axios'
const Login = () => {
  const navigate = useNavigate()
  const { serverUrl } = useContext(AuthDataContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const HandleLogin = async () => {
    try {

      setLoading(true);
      const response = await axios.post(
        `${serverUrl}/api/auth/login`,
        {
          email,
          password
        },
        { withCredentials: true }
      );
      setEmail('');
      setPassword('');
      setError(null);
      navigate('/');
      console.log('Login response:', response.data);
      setLoading(false);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Something went wrong";
      setError(errorMessage);
      console.error("Login error:", errorMessage);
      setLoading(false);



    }
  };

  return (
    <div className='w-full flex justify-center items-center h-screen bg-white/40 backdrop-blur-sm'>
      <div className='card w-full max-w-sm p-6 backdrop:blur-sm bg-white/40 rounded-lg shadow-md'>
        <h1 className='text-2xl font-bold'>Login</h1>
        <p className='subtitle text-sm text-gray-600 mb-2'>
          Welcome back! Please enter your details.
        </p>
        <form className='flex flex-col gap-4' onSubmit={(e) => {
          e.preventDefault();
          HandleLogin();
        }}>
          <label className='flex flex-col gap-1'>
            <input className='input border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500' type='email' onChange={(e) => setEmail(e.target.value)} placeholder='you@example.com' />
          </label>
          <label className='flex flex-col gap-1'>
            <div className='relative'>
              <input className='input w-full border border-gray-300 rounded-md py-2 px-3 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500' type={showPassword ? 'text' : 'password'} onChange={(e) => setPassword(e.target.value)} placeholder='Password' />
              <button
                type='button'
                className='absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700'
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>
          {error && (
            <p className='text-red-500 bg-red-100 border flex justify-center items-center p-2 rounded-md border-red-500 text-sm'>
              {error}
            </p>
          )}
           <button type='submit' className='primary justify-around bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p className='text-sm text-gray-600 text-center flex justify-center items-center gap-1'>
            Don't have an account? <Link to='/signup' className='text-blue-500 hover:text-blue-700'>Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login