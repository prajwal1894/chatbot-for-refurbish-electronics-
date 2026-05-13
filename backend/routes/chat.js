const express = require('express');
const router = express.Router();
const { chat, getChatHistory } = require('../controllers/chatController');
const { auth } = require('../middleware/auth');

router.post('/', auth, chat);
router.get('/:sessionId', auth, getChatHistory);

module.exports = router;