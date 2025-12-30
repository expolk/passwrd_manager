import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App' // Puede ser .jsx o no, da igual
import './index.css'   // <--- ¡ESTA LÍNEA ES CRÍTICA!

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)