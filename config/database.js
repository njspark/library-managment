const mongoose =require('mongoose');

const connectdb =async()=>{
  try{await mongoose.connect(process.env.mongodb)
    console.log("connected to database")

  }catch(error){
    console.log("error connecting to database",error);
    process.exit(1);
    }
  
}
