const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');
const commentController = require('../controllers/commentController');

const { protect, adminOnly } = require('../middleware/authMiddleware');



router.get('/', bookController.getBooks);
router.post('/', protect, adminOnly, bookController.createBook);
router.delete('/:id', protect, adminOnly, bookController.deleteBook);

router.post('/:bookId/comments', protect, commentController.addComment);
router.get('/:bookId/comments', commentController.getCommentsByBook);

module.exports = router;