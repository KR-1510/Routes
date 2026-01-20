// import React from 'react'
// import { useNavigate } from 'react-router'

// const Footer = () => {
//   const navigate = useNavigate();

//   return (
//     <button onClick={() => navigate('/dashboard')}>
//       Submit
//     </button>
//   );
// };

// export default Footer;

import { NavLink } from 'react-router';
const Footer = () => {
 return( <nav className='footbar'>
        <ul className='foot-list'>
            <li>
                <NavLink className='nav-link' to='/'>Logout</NavLink>
            </li>
            </ul>
            </nav>
 );
};

export default Footer;
