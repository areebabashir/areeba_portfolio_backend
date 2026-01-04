import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { uploadMultiple } from '../middleware/upload.js';
import * as certificationController from '../controllers/certificationController.js';

const router = express.Router();

// Get all certifications (public)
router.get('/', certificationController.getAllCertifications);

// Get single certification (public)
router.get('/:id', certificationController.getCertificationById);

// Create certification (admin only) - with file upload
router.post('/', authenticate, uploadMultiple, certificationController.createCertification);

// Update certification (admin only) - with file upload
router.put('/:id', authenticate, uploadMultiple, certificationController.updateCertification);

// Delete certification (admin only)
router.delete('/:id', authenticate, certificationController.deleteCertification);

export default router;

