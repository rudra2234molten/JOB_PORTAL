import React from 'react'
import NavBar from './Components/NavBar'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <section className='tracking-wide'>
      <NavBar />
      <section>
        <Outlet />
      </section>
    </section>
  )
}

export default App