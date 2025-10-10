import axios from 'axios'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { setIsAuthenticated } from './Redux/authSlice'

const navLinks = [
  { label: 'Jobs', path: '/jobs' },
  { label: 'Browse', path: '/browse' },
  { label: 'Contact Us', path: '/contact-us' },
  { label: 'About', path: '/about' },
]

const NavBar = () => {
  const [dropdown, setDropdown] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(store => store.auth)

  const handleSignout = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_USER_API_ENDPOINT}/signout`, { withCredentials: true })
      toast.success(response.data.message)
      dispatch(setIsAuthenticated(false))
      setDropdown(false)
      navigate('/signin')
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(`SignOut Error: ${error.response.data.message}`)
    }
  }

  return (
    <header className='sticky top-0'>
      <nav className='flex relative justify-between items-center h-auto w-full px-20 shadow-md bg-white top-0'>
        <Link to={'/'} className='text-3xl font-bold cursor-pointer text-slate-700'><span className='text-blue-500'>Mx</span> Jobs</Link>
        <aside className='flex h-full'>
          {
            navLinks.map(({ label, path }, index) => (
              <NavLink key={index} to={path} className={({ isActive }) => `px-3 py-4 h-full hover:text-blue-500 transition-all duration-500 font-semibold text-slate-600 ${isActive ? 'border-b-4 bg-gradient-to-t from-blue-100 via-transparent to-transparent border-blue-500 text-blue-600' : 'border-b-4 border-transparent'}`}>{label}</NavLink>
            ))
          }
        </aside>
        <aside className={`flex gap-2 items-center`}>
          {
            !isAuthenticated ? <div className='flex gap-2'>
              <Link to={'/signin'} className='font-semibold py-1.5 px-3 rounded-md border-2 border-transparent transition-all duration-500 hover:border-blue-100'>SignIn</Link><Link to={'signup'} className='bg-blue-500 hover:bg-blue-600 transition-all duration-500 text-white font-semibold px-3 py-1.5 rounded-md'>SignUp</Link>
            </div> :
              <aside className='h-10 w-10 cursor-pointer rounded-full' onClick={() => setDropdown(!dropdown)}>
                <img src="https://res.cloudinary.com/dbm4zsa3j/image/upload/v1759813267/profile_ad74sn.png" alt="profile-icon" className='w-full h-ful' />
              </aside>
          }
        </aside>
        <aside className={`bg-white transition-all duration-500 ${dropdown ? 'flex' : 'hidden'} absolute right-[5%] shadow-lg rounded-lg p-3 -bottom-[150%] items-center gap-3`}>
          <button onClick={handleSignout} className='font-semibold py-1.5 px-3 rounded-md border-2 border-transparent transition-all duration-500 hover:border-blue-100'>SignOut</button>
          <Link className='hover:underline'>view profile</Link>
        </aside>
      </nav>
    </header>
  )
}

export default NavBar