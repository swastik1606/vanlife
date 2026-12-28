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
import NotFound from './pages/NotFound.jsx'
import RentedVans from './pages/RentedVans.jsx'
import Success from './pages/payment/Success.jsx'
import Cancel from './pages/payment/Cancel.jsx'
import { HostOnlyRoute, ProtectedRoute, PublicOnlyRoute } from './components/guards.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route element={<PublicOnlyRoute />}>
            <Route path='register' element={<Register />} />
            <Route path='login' element={<Login />} />
          </Route>

          <Route path='vans' element={<Vans />} />
          <Route path='vans/:id' element={<VanDetails />} />
          <Route path='about' element={<About />} />

          <Route element={<ProtectedRoute />}>
            <Route path='my-vans' element={<RentedVans />} />
            <Route path='host' element={<HostLayout />}>
              <Route index element={<Dashboard />} />
              <Route element={<HostOnlyRoute />}>
                <Route path='vans' element={<HostVans />} />
                <Route path='vans/create' element={<CreateVan />} />
                <Route path='vans/edit/:id' element={<EditVan />} />
                <Route path='reviews' element={<Reviews />} />
              </Route>
            </Route>
            <Route path='/success' element={<Success />} />
            <Route path='/cancel' element={<Cancel />} />
          </Route>
          
          <Route path='*' element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <App />
)
