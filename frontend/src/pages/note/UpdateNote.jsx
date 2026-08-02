import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useUpdateNoteMutation, useDeleteNoteMutation } from "../../redux/api/notes"
import { useParams } from "react-router-dom"
import { useGetUsersQuery } from '../../redux/api/users'
import {
  AiOutlineSave,
  AiOutlineDelete,
} from "react-icons/ai";

function UpdateNote(){
    const [UpdateNote, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useUpdateNoteMutation()
    const {id:noteId} = useParams()
    console.log("Extracted noteId type:", typeof noteId, "Value:", noteId)
    const [deleteNote, {
        isSuccess: isDelSuccess,
        isError: isDelError,
        error: delerror
    }] = useDeleteNoteMutation()
    const {data: users=[]} = useGetUsersQuery()
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [finished, setFinished] = useState('')
    const [userId, setUserId] = useState('')
    useEffect(() => {
        if (isSuccess) {
            setName('')
            setDescription('')
            setUserId('')
            navigate('/notes')
        }
    }, [isSuccess, navigate])
    const canSave = [name, description, userId].every(Boolean) && !isLoading

    const onSaveNoteClicked = async (e) => {
        e.preventDefault()
        if (canSave) {
            await UpdateNote({id:noteId, UpdatedNote:{User: userId, name, description,finished}})
        }
    }
    const onDeleteNoteClicked = async () => {
        await deleteNote({ id: noteId})
    }
    const usersArray = users?.ids 
        ? users.ids.map(id => users.entities[id]) 
        : (Array.isArray(users) ? users : [])

    const options = usersArray.map(user => (
        <option key={user._id} value={user._id}>
            {user.username}
        </option>
    ))
   return(
        <>
            

            <form className="form" >
                
                <label className="text-m text-black font-medium" htmlFor="name">
                    Name:</label>
                <br/>    
                <input
                    id="name"
                    name="name"
                    className="block min-w-0  bg-gray-800 w-1/4 py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6 rounded ml-1"
                    type="text"
                    autoComplete="off"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br/>
                <label className="text-m text-black font-medium" htmlFor="descriptiong">
                    Description:</label>
                <br/>
                <textarea
                    id="description"
                    className="block min-w-0  bg-gray-800 w-1/4 py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6 rounded ml-1"
                    name="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <br/>
                <label className="text-m text-black font-medium" htmlFor="note-finished">
                            WORK STATUS:
                            <input
                                className="form__checkbox"
                                id="note-finished"
                                name="finished"
                                type="checkbox"
                                checked={finished}
                                onChange={(e) => setFinished(e.target.checked)}
                            />
                            <span className="text-m text-black font-medium ml-1">
    {finished ? "finished" : "unfinished"}
</span>
                        </label>
                <br/>
                <br/>
                <label className="text-m text-black font-medium" htmlFor="username">
                    ASSIGNED TO:</label>
                <br/>
                <select
                    id="username"
                    name="username"
                    class="col-start-1 row-start-1 w-1/4 appearance-none rounded-md bg-gray-800 py-1.5 pr-7 pl-3 text-base text-gray-400 *:bg-gray-800 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 ml-1"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                >   <option value="">-- Select a User --</option> 
                    {options}
                </select>
                <br/>
                <div className="flex h-screen items-start justify-center mt-8">
                    
                    <div className="flex gap-4" >
                        <button
                            className=" flex bg-teal-300 hover:bg-teal-400 px-10 py-2 rounded  "
                            title="Save"
                            disabled={!canSave}
                            onClick={onSaveNoteClicked}
                        >
                         <AiOutlineSave className="text-2xl"/>
                        </button>
                    
                    <button
                            className=" flex bg-teal-300 hover:bg-teal-400 px-10 py-2 rounded  "
                            title="Delete"
                            onClick={onDeleteNoteClicked}
                        >
                            <AiOutlineDelete className="text-2xl"/>
                        </button>
                    </div>
                </div>
            </form>
        </>
    )
}

export default UpdateNote