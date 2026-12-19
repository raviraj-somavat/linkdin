import React, { useContext, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'
import Loader from './pages/Loader'
import UserProvider, { UserContext } from './context/UserContext'

const AppRoutes = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { userData } = useContext(UserContext);

  return (
    isLoading ? (
      <Loader onFinish={() => setIsLoading(false)} />
    ) : (
      <Routes>
        <Route
          path="/"
          element={userData ? <Home /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/login"
          element={userData ? <Navigate to="/" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={userData ? <Navigate to="/" replace /> : <Signup />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    )
  )
}

const App = () => (
  <UserProvider>
    <AppRoutes />
  </UserProvider>
)

export default App