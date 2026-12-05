import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import './index.css'
import Layout from './Layout'
import AddTask from './AddTask'
import ManageTask from './ManageTask'
import UpdateTask from './UpdateTask'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
     <Routes>
        <Route path="/" element={<Layout />} />
         <Route path="/add-task" element={<AddTask />} />
         <Route path="/manage-task" element={<ManageTask />} />
         <Route path="/edit-task" element={<UpdateTask />} />
     </Routes> 
    </Router>

  </StrictMode>,
)
