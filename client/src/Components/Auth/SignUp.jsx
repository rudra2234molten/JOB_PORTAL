import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CloudinaryUpload from '../../Utils/CloudinaryUpload'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '../Redux/authSlice'

const SignUp = () => {

  const [signupData, setSignupData] = useState({ fullname: '', username: '', phonenumber: '', email: '', password: '', role: 'student', avatar: '' })
  const navigate = useNavigate()

  const { loading } = useSelector(store => store.auth)
  const dispatch = useDispatch()



  const handleChange = async e => {
    const { name, value, type } = e.target
    if (type === 'file') {
      const file = e.target.files[0]
      await setSignupData({ ...signupData, [name]: file })
    } else {
      setSignupData({ ...signupData, [name]: value })
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()
    dispatch(setLoading(true))
    if (signupData.avatar === '') {
      signupData.avatar = await CloudinaryUpload(signupData.avatar)
    }
    try {
      const response = await axios.post(`${process.env.REACT_APP_USER_API_ENDPOINT}/signup`, signupData, { withCredentials: true })
      if (response.data.success) {
        toast.success(response.data.message)
        setSignupData({ fullname: '', username: '', phonenumber: '', email: '', password: '', role: 'student', avatar: '' })
        navigate('/signin')
      } else {
        toast.error(response.data.message)
      }
      console.log(response)
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(`User SignUp Error: ${error.response.data.message}`)
    } finally {
      dispatch(setLoading(false))
    }
  }

  return (
    <section className='py-10'>
      <h1 className='text-center pb-5 font-semibold text-2xl text-slate-700'>SignUp</h1>
      <form onSubmit={handleSubmit} method="post" className='w-[35rem] p-5 text-slate-600 rounded-lg flex flex-col gap-y-3 shadow-xl mx-auto'>
        <div className='flex flex-col gap-y-1'>
          <label className='capitalize text-slate-700 font-semibold' htmlFor="fullname">full name</label>
          <input value={signupData.fullname} onChange={handleChange} required className='border-2 border-slate-300 rounded-md p-1.5 focus:outline-blue-300' type="text" name="fullname" id="fullname" />
        </div>
        <div className='flex flex-col gap-y-1'>
          <label className='capitalize text-slate-700 font-semibold' htmlFor="username">username</label>
          <input value={signupData.username} onChange={handleChange} required className='border-2 border-slate-300 rounded-md p-1.5 focus:outline-blue-300' type="text" name="username" id="username" />
        </div>
        <div className='flex flex-col gap-y-1'>
          <label className='capitalize text-slate-700 font-semibold' htmlFor="phonenumber">phone number</label>
          <input value={signupData.phonenumber} onChange={handleChange} required className='border-2 border-slate-300 rounded-md p-1.5 focus:outline-blue-300' type="tel" name="phonenumber" id="phonenumber" />
        </div>
        <div className='flex flex-col gap-y-1'>
          <label className='capitalize text-slate-700 font-semibold' htmlFor="email">email</label>
          <input value={signupData.email} onChange={handleChange} required className='border-2 border-slate-300 rounded-md p-1.5 focus:outline-blue-300' type="email" name="email" id="email" />
        </div>
        <div className='flex flex-col gap-y-1'>
          <label className='capitalize text-slate-700 font-semibold' htmlFor="password">password</label>
          <input value={signupData.password} onChange={handleChange} required className='border-2 border-slate-300 rounded-md p-1.5 focus:outline-blue-300' type="password" name="password" id="password" />
        </div>
        <div className='flex items-center gap-3'>
          <div className='flex items-center gap-2'>
            <input value='student' checked={signupData.role === 'student'} onChange={handleChange} required type="radio" name="role" id="student" className='accent-blue-600' />
            <label className='capitalize text-slate-700 font-semibold cursor-pointer' htmlFor="student">student</label>
          </div>
          <div className='flex items-center gap-2'>
            <input value='recruiter' checked={signupData.role === 'recruiter'} onChange={handleChange} required type="radio" name="role" id="recruiter" className='accent-blue-600' />
            <label className='capitalize text-slate-700 font-semibold cursor-pointer' htmlFor="recruiter">recruiter</label>
          </div>
        </div>
        <div className='flex flex-col gap-y-1'>
          <label className='capitalize text-slate-700 font-semibold' htmlFor="avatar">avatar (optional)</label>
          <input onChange={handleChange} type="file" name="avatar" id="avatar" />
        </div>
        <div>
          {
            loading ? <button type="button" class="bg-blue-500 flex justify-center items-center hover:bg-blue-600 transition-all duration-500 text-white font-semibold px-3 py-1.5 rounded-md w-full hover:shadow-[0px_5px_10px_#94a3b8]">
              <svg width="20" height="20" fill="currentColor" className="mr-2 animate-spin" viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
                <path d="M526 1394q0 53-37.5 90.5t-90.5 37.5q-52 0-90-38t-38-90q0-53 37.5-90.5t90.5-37.5 90.5 37.5 37.5 90.5zm498 206q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-704-704q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm1202 498q0 52-38 90t-90 38q-53 0-90.5-37.5t-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-964-996q0 66-47 113t-113 47-113-47-47-113 47-113 113-47 113 47 47 113zm1170 498q0 53-37.5 90.5t-90.5 37.5-90.5-37.5-37.5-90.5 37.5-90.5 90.5-37.5 90.5 37.5 37.5 90.5zm-640-704q0 80-56 136t-136 56-136-56-56-136 56-136 136-56 136 56 56 136zm530 206q0 93-66 158.5t-158 65.5q-93 0-158.5-65.5t-65.5-158.5q0-92 65.5-158t158.5-66q92 0 158 66t66 158z">
                </path>
              </svg>
              loading...
            </button> :
              <button className={`bg-blue-500 hover:bg-blue-600 transition-all duration-500 text-white font-semibold px-3 py-1.5 rounded-md w-full hover:shadow-[0px_5px_10px_#94a3b8]`} type="submit">SignUp</button>
          }
          <Link to={'/signin'} className='hover:underline text-center block pt-5'>Already have a account <span className='text-blue-600'>SignIn</span></Link>
        </div>
      </form>
    </section>
  )
}

export default SignUp