import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import ButtonApp from './ButtonApp'
// import BadgeApp from './BadgeApp'
// import TableApp from './TableApp'
import ToDoApp from './ToDoApp'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   {/* <ButtonApp /> */}
   {/* <BadgeApp /> */}
   {/* <TableApp /> */}
   <ToDoApp />
   
  </StrictMode>,
)
