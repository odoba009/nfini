import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Index } from './pages'
import { Signin } from './pages/signin'
import { Info } from './pages/info'





export default function Router() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Index/>}/>
            <Route path='/login' element={<Signin/>}/>
            <Route path='/account-information' element={<Info/>}/>
        </Routes>
    </BrowserRouter>
  )
}