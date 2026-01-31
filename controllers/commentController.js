const Comment = require('../models/Comment');

exports.addComment = async (req, res) => {
    try {
        const { content } = req.body;
        const newComment = new Comment({
            content,
            book: req.params.bookId,
            user: req.user.id
        });
        await newComment.save();
        res.status(201).json(newComment);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getCommentsByBook = async (req, res) => {
    try {
        const comments = await Comment.find({ book: req.params.bookId })
            .populate('user', 'email role');

        res.json(comments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};