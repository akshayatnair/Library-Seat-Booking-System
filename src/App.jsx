
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import BookSeat from './components/BookSeat'
import ViewSeat from './components/ViewSeat'
import { useState } from 'react'
function App() {
  const  [bookings, setBookings]=useState([]);
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
         <Route path="/bookseat" element={<BookSeat bookings={bookings} setBookings={setBookings}/>}/>
          <Route path="/viewseat" element={<ViewSeat bookings={bookings}/>}/>
        </Routes>
        </BrowserRouter>
      
    </>
  )
}

export default App
