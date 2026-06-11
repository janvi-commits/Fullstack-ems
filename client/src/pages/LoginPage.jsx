import React from 'react'
import  LoginLeftSide  from "../components/LoginLeftSide";
import  LoginForm  from "../components/LoginForm";

const LoginPage = () => {
  return (
    <div className='min-h-screen flex flex-col md:flex-row'>
      <LoginLeftSide />
      <LoginForm/>
    </div>  
  )
}

export default LoginPage
