import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import LayoutApp from './LayoutApp'
import PageNotFound from './components/PageNotFound'
import './assets/customers/css/style.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<LayoutApp />} />
        <Route path='*' element={<PageNotFound />} />
         
      </Routes>
    </Router> 
  </StrictMode>,
)
