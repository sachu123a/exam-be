const express = require('express');

const router = express.Router();

const upload = require('./middleware/uploadMiddleware')

const {
    uploadFile,
    getAllFiles,
    deleteFile,
    
} = require('./controllers/fileController');


router.post('/upload', upload.single('file'), uploadFile);

router.get('/files', getAllFiles);

router.delete('/files/:id', deleteFile);




module.exports = router;