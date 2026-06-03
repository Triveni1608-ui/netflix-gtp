import React, { useState } from 'react'
import Header from './Header'

const Login = () => {
  // Toggle between the sign in and sign up form
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  return (
    <div className="relative">
      <Header />
      <div>
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/435e8bb8-7f1b-49cb-8da8-bff997124294/web/IN-en-20260511-TRIFECTA-perspective_ec39852e-0b48-4e8a-b415-dd8376cd83ce_large.jpg"
          alt="backgrond image"
        />
      </div>
      <form className="absolute p-12 w-3/12 bg-black top-60 left-1/3 bg-opacity-80">
        <h1 className="font-bold text-white text-3xl py-4">{isSignInForm ? 'Sign In' : 'Sign Up'}</h1>
        {!isSignInForm && 
         <input
          type="text"
          placeholder="fullname"
          className="my-2 p-2 w-full bg-gray-600"
        />
  }
        <input
          type="text"
          placeholder="username"
          className="my-2 p-2 w-full bg-gray-600"
        />
        <input
          type="password"
          placeholder="password"
          className="my-2 p-2 w-full bg-gray-600"
        />
        <button className="p-3 my-4 bg-red-800 w-full text-white rounded-lg my-10">
          {isSignInForm ? 'Sign In' : 'Sign Up'}
        </button>
        <p className="text-white text-xs cursor-pointer" onClick={toggleSignInForm}>
          {isSignInForm ? 'New to Netflix? Sign Up Now' : 'Already Registered? Sign In Now'}
        </p>
      </form>
    </div>
  );
};

export default Login