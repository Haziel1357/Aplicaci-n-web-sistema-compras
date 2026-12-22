import { BrowserRouter, Route, Routes } from 'react-router'
import { Home } from './pages/Home'
import Login from './pages/Login'
import { Register } from './pages/Register'
import { Forgot } from './pages/Forgot'
import { Confirm } from './pages/Confirm'
import { NotFound } from './pages/NotFound'
import Dashboard from './layout/Dashboard'
import Profile from './pages/Profile'
import List from './pages/List'
import Details from './pages/Details'
import Create from './pages/Create'
import Update from './pages/Update'
import Chat from './pages/Chat'
import Reset from './pages/Reset'
import Panel from './pages/Panel'
import ProtectedRoute from './routes/protectedRoute'

import RoleRoute from './routes/RoleRoute'
import { Forbidden } from './pages/Forbidden'
import Admin from './pages/Admin'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path='login' element={<Login />} />
        <Route path='register' element={<Register />} />
        <Route path='forgot/:id' element={<Forgot />} />
        <Route path='confirm/:token' element={<Confirm />} />
        <Route path='reset/:token' element={<Reset />} />

        
        <Route path='forbidden' element={<Forbidden />} />

        {/* Rutas protegidas del Dashboard que son por autenticación*/}
        <Route element={<ProtectedRoute />}>
          <Route path='/dashboard' element={<Dashboard />}>
            <Route index element={<Panel />} />
            <Route path='profile' element={<Profile />} />
            <Route path='list' element={<List />} />
            <Route path='details/:id' element={<Details />} />
            <Route path='create' element={<Create />} />
            <Route path='update/:id' element={<Update />} />
            <Route path='chat' element={<Chat />} />

            {/* Vamos a crear la ruta que es solo del rol de administrador*/}
            <Route element={<RoleRoute rolesPermitidos={"administrador"} />}>
              <Route path='admin' element={<Admin />} />
            </Route>

          </Route>
        </Route>

        {/* La ruta comodín '*' siempre debe ir al final */}
        <Route path='*' element={<NotFound />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App