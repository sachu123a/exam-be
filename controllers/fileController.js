const File = require('../models/fileModel');
const fs = require('fs');


exports.uploadFile = async (req, res) => {

    const newFile = new File({
        fileName: req.file.originalname,
        fileType: req.file.mimetype,
        size: req.file.size,
        path: req.file.path
    });

    await newFile.save();

    res.status(200).json(newFile);
};

exports.getAllFiles = async (req, res) => {

    const files = await File.find();

    res.status(200).json(files);
};


exports.deleteFile = async (req, res) => {

    const file = await File.findByIdAndDelete(req.params.id);

    if (!file) {
        return res.status(404).json("File not found");
    }

    fs.unlinkSync(file.path);

    res.status(200).json("File deleted successfully");
};

