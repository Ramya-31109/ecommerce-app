import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css' // This imports your global styles

// 1. Find the element with id="root" in your index.html
const rootElement = document.getElementById('root');

// 2. Create the React root and render the App component
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
} else {
  console.error("Failed to find the root element. Make sure index.html has a <div id='root'></div>")
}