import { apiSlice } from "./apiSlice";
import { NOTE_URL } from "../constants";

export const noteApiSlice = apiSlice.injectEndpoints({
    endpoints:(builder)=>({
        createNote: builder.mutation({
            query:(newNote)=>({
                url:`${NOTE_URL}`,
                method:"POST",
                body:newNote,
            }),
        }),
        deleteNote: builder.mutation({
            query:(id)=>({
                url:`${NOTE_URL}/delete/${id}`,
                method:"DELETE",
                body:deleteNote,
            }),
        }),
        updateNote: builder.mutation({
            query:({ id, UpdatedNote, ...rest })=>({
                url:`${NOTE_URL}/update/${id}`,
                method:"PUT",
                body: UpdatedNote ? UpdatedNote : rest, 
            }),
        }),
        getNotes: builder.query({
            query:()=>({
                url:`${NOTE_URL}`,
                
            }),
        }),
        
    }),
});

// Add this export at the bottom of your noteApiSlice.js
export const { 
    useCreateNoteMutation,
    useDeleteNoteMutation, 
    useUpdateNoteMutation, 
    useGetNotesQuery 
} = noteApiSlice;
