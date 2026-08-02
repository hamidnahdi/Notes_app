import Note from "../models/Note.js"
import User from "../models/User.js"


const createNote =async (req, res) => {
  try {
    
    const newNote = new Note(req.body)
    const name=newNote.name
    const duplicate = await Note.findOne({name}).lean().exec()

    if (duplicate) {
        return res.status(409).json({ message: 'Duplicate note' })
    }
    else{
        const savedNote = await newNote.save()
        res.json(savedNote)
    }
    
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

const deleteNote = async (req,res) =>{
  try {
    const {id}=req.params
    const deleteNote=await Note.findByIdAndDelete(id)
    if(!deleteNote){
      return res.status(404).json({ message: "Note not found" });
    }
    res.json({ message: "Movie Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
const getAllNotes = async (req, res) => {
    try {
    const userId = req.userId || req.user?._id || req.user?.id; 
    const isAdmin = req.isAdmin || req.user?.isAdmin; 
    let notes;
    if (isAdmin) {
      notes = await Note.find().lean();
    } else {
      notes = await Note.find({ User: userId }).lean(); 
    }
    if (!notes) {
      return res.status(200).json([]);
    }
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedNote = await Note.findByIdAndUpdate(id, req.body, {
      returnDocument: 'after',
    });

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


 export {createNote, getAllNotes,deleteNote,updateNote}