import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { uploadMultiple } from '../middleware/upload.js';
import * as experienceController from '../controllers/experienceController.js';

const router = express.Router();

// Get all experiences (public)
router.get('/', experienceController.getAllExperiences);

// Get single experience (public)
router.get('/:id', experienceController.getExperienceById);

// Create experience (admin only) - with file upload
router.post('/', authenticate, uploadMultiple, experienceController.createExperience);

// Update experience (admin only) - with file upload
router.put('/:id', authenticate, uploadMultiple, experienceController.updateExperience);

// Delete experience (admin only)
router.delete('/:id', authenticate, experienceController.deleteExperience);

export default router;

