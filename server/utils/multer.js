import multer from "multer"

//configure storage

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads/")
    },
    filename:function(req,file,cb){
        cb(null,`${Date.now()}-${file.originalname}`)
    },
})

//file filter
const fileFilter=(req,file,cb)=>{
    const allowedTypes=["image/jpeg","image/jpg","image/png","application/pdf"]

    if(allowedTypes.includes(file.mimetype)){
        cb(null,true)
    }
    else{
        cb(new Error("Invalid file type. Only JPEG, PNG and PDF are allowed."),false)
    }
}
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
})

export default upload