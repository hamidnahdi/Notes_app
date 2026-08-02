import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema;
const noteSchema =mongoose.Schema(
    {
        
        User: { 
            type: ObjectId, 
            ref: "User", 
            required: true },
        name:{
            type: String,
            required: true,
        },
        description:{
            type:String,
            required:true,
        },
        finished:{
            type: Boolean,
            default:false,
        },
    },
    {timestamps:true}
)

const Note =mongoose.model("Note",noteSchema)

export default Note