const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const UserSchema = new mongoose.Schema({
  name: {
     type: String, 
     required: true, 
     minlength: 3 
  },
  
  email: { 
    type: String, 
    required: true, 
    unique: true, 
  
  },
  
  idNo: { 
    type: String, 
    required: true, 
    minlength: 5 
  },
  
  phone: { 
    type: String, 
    required: true, 
    match: [/^07[0-9]{8}$/, "Phone number must start with 07 and have 10 digits"]
  },
  
  role: { 
    type: String, 
    enum: ["donor", "recipient"], 
    required: true 
  },
  
  location: { 
    type: String, 
    required: true 
  }
  
}, { timestamps: true });


UserSchema.plugin(passportLocalMongoose, {
  usernameField: "email"
});

module.exports = mongoose.model("User", UserSchema);
