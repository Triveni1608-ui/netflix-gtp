import React from 'react'
import Header from './Header'

const Login = () => {
  return (
    <div className='relative'>
      <Header/>
      <div>
      <img src="https://assets.nflxext.com/ffe/siteui/vlv3/435e8bb8-7f1b-49cb-8da8-bff997124294/web/IN-en-20260511-TRIFECTA-perspective_ec39852e-0b48-4e8a-b415-dd8376cd83ce_large.jpg" alt="backgrond image" />
    </div>
    <form className='absolute p-12 w-3/12 bg-black top-60 left-1/3'>
      <h1 className='font-bold text-white text-3xl py-4'>Sign In</h1>
      <input type="text" placeholder='username' className='my-2 p-2 w-full'/>
      <input type='password' placeholder='password' className='my-2 p-2 w-full'/>
      <button className='bg-white p-3 my-4 bg-red-800 w-full text-white'  >Sign In</button>
      </form>
    </div>
  )
}

export default Login