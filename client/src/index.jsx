import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import Home from './pages/Home'
import Vans from './pages/Vans'
import About from './pages/About'
import HostLayout from './components/HostLayout'
import Dashboard from './pages/host/Dashboard'
import HostVans from './pages/host/Vans'
import Reviews from './pages/host/Reviews'
import CreateVan from './pages/host/CreateVan.jsx'
import VanDetails from './pages/VanDetails.jsx'
import EditVan from './pages/host/EditVan.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='register' element={<Register />} />
          <Route path='login' element={<Login />} />
          <Route path='vans' element={<Vans />} />
          <Route path='vans/:id' element={<VanDetails />} />
          <Route path='about' element={<About />} />

          <Route path='host' element={<HostLayout />}>
            <Route index element={<Dashboard />} />
            <Route path='vans' element={<HostVans />} />
            <Route path='vans/create' element={<CreateVan />} />
            <Route path='vans/edit/:id' element={<EditVan />} />
            <Route path='reviews' element={<Reviews />} />
          </Route>

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)
