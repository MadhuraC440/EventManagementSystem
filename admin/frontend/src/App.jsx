import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'

import AddEvent from './components/AddEvent'
import Events from './components/Events'
import EditEvent from './components/EditEvent'
import DisplayEvent from './components/DisplayEvent'
import Tickets from './components/Tickets'
import AdminDashboard from './components/AdminDashboard'

  
  function App (){
    
  return <>
    <BrowserRouter>
      <Routes>
        <Route path='/addEvent' element={<AddEvent/>}></Route>
        <Route path='/event' element={<Events/>}></Route>
        <Route path='/' element={<AdminDashboard/>}></Route>
        <Route path='/edit/:id' element={<EditEvent/>}></Route>
        <Route path='/display/:id' element={<DisplayEvent/>}></Route>
        <Route path='/ticket' element={<Tickets/>}></Route>
      </Routes>
    </BrowserRouter>
  </>
}
export default App;
