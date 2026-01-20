// import {Outlet} from 'react-router'
// import Header from '../components/Header';
// import { NavLink } from 'react-router';
// const Dashboard=()=>{
//     return(
//         <>
        
//         <main><Outlet/> </main>
//         </>
//     )
// }
// export default Dashboard;
import { NavLink, Outlet } from 'react-router';
import '../index.css'
const Dashboard = () => {
  return (
    <>
      <h1>Dashboard</h1>
      <nav className='navbar'>
                  <ul className='nav-list'>
              <li>
                              <NavLink className='nav-link' to='Overview'>overview</NavLink>
                          </li>
                          <li>
                              <NavLink className='nav-link' to='Settings'>Settings</NavLink>
                          </li>
                          <li>
                            <NavLink className='nav-link' to='error'>User</NavLink>
                          </li>
              
              </ul>
              </nav>
      <Outlet />
    </>
  );
};

export default Dashboard;
