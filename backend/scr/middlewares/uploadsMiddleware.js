const multer = require("multer")
const fs = require("fs")

const uploadDir = "scr/uploads/"

// Ensure the uploads directory exists
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}

const storage=multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,uploadDir)
    },
    filename:function(req,file,cb){
        cb(null,Date.now()+ "-" + file.originalname)
    }
})

const upload =multer({storage})

module.exports=upload