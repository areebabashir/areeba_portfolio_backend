import express from 'express';
import { authenticate } from '../middleware/auth.js';
import * as messageController from '../controllers/messageController.js';

const router = express.Router();

// Create message (public - contact form)
router.post('/', messageController.createMessage);

// Get all messages (admin only)
router.get('/', authenticate, messageController.getAllMessages);

// Get single message (admin only)
router.get('/:id', authenticate, messageController.getMessageById);

// Mark message as read (admin only)
router.patch('/:id/read', authenticate, messageController.markMessageAsRead);

// Delete message (admin only)
router.delete('/:id', authenticate, messageController.deleteMessage);

export default router;

