import React from 'react'
import { Route, Routes } from 'react-router-dom'
import App from '../App'
import Homepage from '../pagees/Homepage'
import EventListingsPage from '../pagees/EventListingsPage'
import EventDetailPage from '../pagees/EventDetailPage'
import LoginPage from '../pagees/LoginPage'
import Dashbord from '../layouts/Dashbord'
import { privetRoute as PrivetRoute } from './PrivetRoute'
import CreateBlogPage from '../pagees/dashbord-pagees/CreateBlogPage'
import BlogListPage from '../pagees/dashbord-pagees/BlogListPage'
function AppRouter() {
  return (
    <div className='bg-blue-50'>
        <Routes>
            <Route path='/' element={<App/>}>
                <Route path='/' element={<Homepage/>}/>
                <Route path='/events' element={<EventListingsPage/>}/>
                <Route path='/eventsDetailse/:id' element={<EventDetailPage/>}/>
            </Route>
            <Route path='/login' element={<LoginPage/>}/>
            <Route  element={<PrivetRoute/>}>
              <Route path='/dashbord' element={<Dashbord/>}>
                <Route path='/dashbord/create-blog' element={<CreateBlogPage/>}/>
                <Route path='/dashbord/blog-list' element={<BlogListPage/>}/>
              </Route>
            </Route>
        </Routes>
    </div>
  )
}

export default AppRouter