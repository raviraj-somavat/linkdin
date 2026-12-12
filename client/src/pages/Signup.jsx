import React, { useContext,useState } from 'react'
import { Link ,useNavigate} from 'react-router-dom'
import { AuthDataContext } from '../context/AuthContext'
import axios from 'axios'
const Signup = () => {
  let { serverUrl } =useContext(AuthDataContext)
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

const HandleSignup = async () => {
  try {
    setLoading(true);

    const response = await axios.post(
      `${serverUrl}/api/auth/signup`,
      {
        username,
        firstName,
        lastName,
        email,
        password
      },
      { withCredentials: true }
    );

    console.log('Signup response:', response.data);

    console.log('Signup successful:', response.data);

    setUsername('');
    setFirstName('');
    setLastName('');
    setEmail('');
    setPassword('');

    navigate('/');
    setError(null);

  } catch (error) {
    setError(error.response?.data || error.message);
    console.error(
      'Error during signup:',
      error.response?.data || error.message
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className='w-full flex justify-center items-center h-screen bg-white/40 backdrop-blur-sm'>
      <div className='card w-full max-w-sm p-6 backdrop:blur-sm bg-white/40 rounded-lg shadow-md'>
        <h1 className='text-2xl font-bold'>Sign Up</h1>
        <p className='subtitle text-sm text-gray-600 mb-2'>
          Create your account
        </p>
        <form className='flex flex-col gap-4' onSubmit={(e) => {
          e.preventDefault();
          HandleSignup();
        }}>
          <label className='flex flex-col gap-1'>
            <input className='input border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500' type='text' value={username} onChange={(e) => setUsername(e.target.value)} placeholder=' Username' />
          </label>
          <label className='flex flex-col gap-1'>
            <input className='input border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500' type='text ' value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder='Name' />
          </label>
          <label className='flex flex-col gap-1'>
            <input className='input border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500' type='text' value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder='Surname' />
          </label>
          <label className='flex flex-col gap-1'>
            <input className='input border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500' type='email' value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='you@example.com' />
          </label>

          <label className='flex flex-col gap-1'>
            <div className='relative'>
              <input
                className='input w-full border border-gray-300 rounded-md py-2 px-3 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500'
                type={showPassword ? 'text' : 'password'}
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type='button'
                className='absolute right-3 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-700'
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>
          {error && <p className='text-red-500 bg-red-100 border flex justify-center items-center p-2  rounded-md border-red-500 text-sm'>{error}</p>}
          <button disabled={loading} type='submit' className='primary justify-around bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'>
           {loading ? 'Signing Up...' : 'Sign Up'}
          </button>
          <p className='text-sm text-gray-600 text-center flex justify-center items-center gap-1'>
            Already have an account? <Link to='/login' className='text-blue-300 hover:text-blue-700'>Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Signup