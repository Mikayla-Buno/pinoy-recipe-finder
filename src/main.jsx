// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // This should now work

// Add Bootstrap CSS
const link = document.createElement('link');
link.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';
link.rel = 'stylesheet';
link.integrity = 'sha384-9ndCyUaHb...';
link.crossOrigin = 'anonymous';
document.head.appendChild(link);

// Add Bootstrap Icons
const iconLink = document.createElement('link');
iconLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css';
iconLink.rel = 'stylesheet';
document.head.appendChild(iconLink);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)