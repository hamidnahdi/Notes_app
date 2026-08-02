
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './redux/store.js'
import { Provider } from 'react-redux'
import {Route, RouterProvider, createRoutesFromElements} from 'react-router-dom'
import { createBrowserRouter} from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import NotesList from './pages/note/NotesList.jsx'
import CreateNote from './pages/note/CreateNote.jsx'
import CreateNoteForm from './pages/note/CreateNoteForm.jsx'
import UpdateNote from './pages/note/UpdateNote.jsx'
import AdminRoute from './pages/admin/AdminRoute.jsx'
import PrivateRoute from './pages/auth/PrivateRoute.jsx'
import Profile from './pages/user/Profile.jsx'
import EmployeeScreen from './pages/EmployeeScreen.jsx'
import UserList from './pages/admin/UserList.jsx'


const router= createBrowserRouter(
    createRoutesFromElements(
        <Route path='/' element={<App/>}>
            <Route index={true} element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>

            <Route path='' element={<PrivateRoute/>}>
                <Route path='/profile' element={<Profile/>}/>
                <Route path='/employee' element={<EmployeeScreen/>}/>
                <Route path='/notes/:id' element={<UpdateNote/>}/>
                <Route path='/notes' element={<NotesList/>}/>
            </Route>
            
            
            <Route path="" element={<AdminRoute/>}>
                <Route path='/notes/create' element={<CreateNoteForm/>}/>
                <Route path='/register' element={<Register/>}/>
                <Route path='/users' element={<UserList/>}/>
            </Route>
        </Route>
    )
)

createRoot(document.getElementById('root')).render(

    <Provider store={store}>
        <RouterProvider router={router}/>
    </Provider>
    )
  
