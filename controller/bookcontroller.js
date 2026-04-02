const book=require('./models/book');

exports.borrowBook=async(req,res)=>{
  try{
    const{studentID,librarianID,returnDate}=req.body;
    const book = await book.findById(req.params.id);
    // const book= req.params.id;
    //const book = await book.findById(book);

    if(!book) {
return
    res.status(400).json({message:"book not found"});
    }
if(book.status==="out"){
    return res.status(400).json({message:"book is already borrowed"});
}
book.status="out";
book.borrowedBy=studentID;
book.issuedBy=librarianID;
book.returnDate=returnDate;

await book.save();

res.status(200).json({message:"book borrowed successfully",book});

  }
  catch{

return  res.status(500).json({message:"error borrowing book"});
  }
}
