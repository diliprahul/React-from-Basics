import React from 'react'

import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'


function Layout() {
    return (
        <>
        
        <Header/>
        <br />
        <Outlet/>
        <br />
        <Footer/>

        </>
    )
}

export default Layout
