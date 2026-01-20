// import Footer from "../components/Footer"; 
// import { Outlet } from "react-router";import React from 'react'
// const Login=()=>{
//     return(
// <>
// <h1>Login</h1>
// <h3>UserName:</h3>
// <input type="text"></input>
// <h3>Pass:</h3>
// <input type="text"></input>
// {/* <main><Outlet/></main> */}
// <Footer/>
// </>

//     );

// }
// export default Login
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { useNavigate } from 'react-router';

const Login = () => {
    const navigate = useNavigate();
  return (  
    <>
      <h1>Login</h1>
<h3>UserName:</h3>
<input type="text"></input>
<h3>Pass:</h3>
<input type="text"></input>

  <button onClick={() => navigate('/dashboard')}>Submit</button>
      <Outlet />
    </>
  );
};

export default Login;
