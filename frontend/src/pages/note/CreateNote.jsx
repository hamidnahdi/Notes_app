import { useSelector } from 'react-redux'
import { useGetUsersQuery } from '../../redux/api/users'
import CreateNoteForm from './CreateNoteForm'

const CreateNote = () => {
    const {data: users} = useGetUsersQuery()

    const content = users ? <CreateNoteForm users={users} /> : <p>Loading...</p>

    return content
}
export default CreateNote