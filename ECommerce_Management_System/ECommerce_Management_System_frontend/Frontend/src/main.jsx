import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'
import AuthProvider from './context/Auth.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>

    <Toaster/>
      <App />

  </AuthProvider>
  
  
)
