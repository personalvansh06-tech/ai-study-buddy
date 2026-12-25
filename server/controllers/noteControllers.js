
const Note = require("../models/note");

// 1. Get all notes of logged-in user
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user._id
        }).sort({ updatedAt: -1 });

        res.json({
            success: true,
            data: notes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch notes"
        });
    }
};


// 2. Get a single note
const getNote = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.json({
            success: true,
            data: note
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch note"
        });
    }
};


// 3. Create a new note
const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.create({
            title,
            content,
            user: req.user._id
        });

        res.status(201).json({
            success: true,
            data: note
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to create note"
        });
    }
};


// 4. Update a note
const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        const note = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                title,
                content
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.json({
            success: true,
            data: note
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to update note"
        });
    }
};


// 5. Delete a note
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        res.json({
            success: true,
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to delete note"
        });
    }
};


module.exports = {
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote
};
