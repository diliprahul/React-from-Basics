import { useState } from 'react'


import './App.css'
import { BrowserRouter, createBrowserRouter } from 'react-router-dom'


import { Route, RouterProvider, createRoutesFromElements} from 'react-router-dom'
import Layout from './components/Layout/Layout'

import Home from './Pages/Home'
import About from './Pages/About'
import CourseDetails from './Pages/CourseDetails'
import Contact from './Pages/Contact'
import Courses from './Pages/Courses'
import Profile from './Pages/Profile'
import Button from './components/Button/Button'

const router = createBrowserRouter(
createRoutesFromElements(
  <Route path='/' element={<Layout/>}>
    <Route path='/Button' element={<Button/>}></Route>
  <Route path='/' element={<Home/>}></Route>
  <Route path='/About' element={<About/>}></Route>
  <Route path='/CourseDetails' element={<CourseDetails/>}></Route>
  <Route path="courses/:id" element={<CourseDetails />} />
  <Route path='/Contact' element={<Contact/>}></Route>
  <Route path='/courses' element={<Courses/>}></Route>
  <Route path='/Profile' element={<Profile/>}></Route>
  </Route>
)
)
function App() {
  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App
