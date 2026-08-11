const mongoose =require('mongoose');

const userSchema =new mongoose.Schema(
    {
        username:{
            type: String,
            required: [true,"Username is required"],
            unique:true,
            minlength:[3,"Minimum length should be atleast 3 Character"]
        },
        password:{
            type:String,
            required: [true,"Username is required"],
            minlength: [8, 'Password must be at least 8 characters']
        }

    },{
        timestamps:true
    }
   
)

module.exports= mongoose.model('User',userSchema);