// import ReactDOM from 'react-dom/client';
// import './index.css';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import Service from './pages/Service';
// import {BrowserRouter,Routes,Route} from 'react-router';
// import Users from './pages/Users'
// import App from './App';
// import Dashboard from './pages/Dashboard';
// import Overview from './components/Overview';
// import Settings from './components/Settings';
// import Login from './pages/Login';
// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(
//   // <BrowserRouter>
//   // <Routes>
//   //   <Route path='/' element={<Login/>}>
//   //   <Route index element={<Home/>}/>
//   //   <Route index path='/about-us'element={<About/>}/>
//   //   <Route path='/contact-us' element={<Contact/>}/>
//   //   <Route path='/services' element={<Service/>}/>
//   //   <Route path='/Users/:id' element={<Users/>}/>
//   //   <Route path='/dashboard' element={<Dashboard/>}>
//   //     <Route path='Overview' element={<Overview/>}/>
//   //     <Route path='Settings' element={<Settings/>}/>
//   //   </Route>
//   //   </Route>
    
//   //   </Routes>
//   //   </BrowserRouter>
//     <BrowserRouter>
//     <Routes>
//       <Route path='/' element={<Login/>}>
//       <Route path='dashboard' element={<Dashboard/>}>
//       <Route path='Overview' element={<Overview/>}/>
//       <Route path='Settings' element={<Settings/>}/>
//      </Route>
//       </Route>
//     </Routes>
//     </BrowserRouter>
// );
import ReactDOM from 'react-dom/client';
import './index.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Service from './pages/Service';
import {BrowserRouter,Routes,Route} from 'react-router';
import Users from './pages/Users';
import App from './App';
import Dashboard from './pages/Dashboard';
import Overview from './components/Overview';
import Settings from './components/Settings';
import Login from './pages/Login';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <Routes>
 <Route path='/' element={<App/>}>
 <Route path='/home' element={<Home/>}/>
  <Route index path='/about-us'element={<About/>}/>
  <Route path='/contact-us' element={<Contact/>}/>
  <Route path='/services' element={<Service/>}/>
  <Route path='/Users/:id' element={<Users/>}/>
      <Route path="/login" element={<Login />}/>
        <Route path="dashboard" element={<Dashboard />}>
          <Route path="overview" element={<Overview />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<h1>404 - Page Not Found</h1>} /> 
        </Route>
        </Route>
      </Routes>
  </BrowserRouter>
);
