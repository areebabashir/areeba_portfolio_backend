import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { uploadMultiple } from '../middleware/upload.js';
import * as projectController from '../controllers/projectController.js';

const router = express.Router();

// Get all projects (public)
router.get('/', projectController.getAllProjects);

// Get single project (public)
router.get('/:id', projectController.getProjectById);

// Create project (admin only) - with file upload
router.post('/', authenticate, uploadMultiple, projectController.createProject);

// Update project (admin only) - with file upload
router.put('/:id', authenticate, uploadMultiple, projectController.updateProject);

// Delete project (admin only)
router.delete('/:id', authenticate, projectController.deleteProject);

export default router;

