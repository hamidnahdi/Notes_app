import {Link} from "react-router-dom"
import { useSelector } from "react-redux";

const EmployeeScreen = () => {
    const date = new Date()
    const today = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'long' }).format(date)
    const { userInfo } = useSelector((state) => state.auth);
  return (
    <section className="mt-3 text-1xl my-4">

            <p>{today}</p>

            <h1>Welcome!</h1>

            <p className="text-blue-500 hover:text-blue-700 " ><Link to="/notes">View techNotes</Link></p>

            <p className="text-blue-500 hover:text-blue-700"><Link to="/profile">View User Settings</Link></p>
            {userInfo.isAdmin && (
                <>
                    <p className="text-blue-500 hover:text-blue-700"><Link to="/users">View Users List</Link></p>

                    <p className="text-blue-500 hover:text-blue-700"><Link to="/register">Create User</Link></p>

                    <p className="text-blue-500 hover:text-blue-700"><Link to="/notes/create">Create Note</Link></p>
                </>)}
            

        </section>
  )
}

export default EmployeeScreen