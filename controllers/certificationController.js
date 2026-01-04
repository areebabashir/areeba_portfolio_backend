import Certification from '../models/Certification.js';

// Get all certifications
export const getAllCertifications = async (req, res) => {
  try {
    const certifications = await Certification.find().sort({ issueDate: -1 });
    res.json(certifications);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get single certification
export const getCertificationById = async (req, res) => {
  try {
    const certification = await Certification.findById(req.params.id);
    if (!certification) {
      return res.status(404).json({ 
        message: 'Certification not found' 
      });
    }
    res.json(certification);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Create certification
export const createCertification = async (req, res) => {
  try {
    // Parse JSON body if it's a string (when using FormData)
    let bodyData = req.body;
    if (typeof req.body === 'string' || (req.body && typeof req.body.data === 'string')) {
      try {
        bodyData = JSON.parse(req.body.data || req.body);
      } catch (e) {
        bodyData = req.body;
      }
    }

    const { title, organization, issueDate, credentialId, credentialUrl, image, skills } = bodyData;

    if (!title || !organization) {
      return res.status(400).json({ 
        message: 'Title and organization are required' 
      });
    }

    // Handle uploaded images
    const imageUrls = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        imageUrls.push(`/uploads/${file.filename}`);
      });
    }

    // If single image URL provided (for backward compatibility)
    const singleImage = image || (imageUrls.length > 0 ? imageUrls[0] : '');

    const certification = new Certification({
      title,
      organization,
      issueDate: issueDate || new Date().toISOString().split('T')[0],
      credentialId: credentialId || '',
      credentialUrl: credentialUrl || '',
      image: singleImage,
      images: imageUrls,
      skills: Array.isArray(skills) ? (typeof skills === 'string' ? JSON.parse(skills) : skills) : [],
    });

    await certification.save();
    res.status(201).json({ 
      message: 'Certification created successfully', 
      certification 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Update certification
export const updateCertification = async (req, res) => {
  try {
    // Parse JSON body if it's a string (when using FormData)
    let bodyData = req.body;
    if (typeof req.body === 'string' || (req.body && typeof req.body.data === 'string')) {
      try {
        bodyData = JSON.parse(req.body.data || req.body);
      } catch (e) {
        bodyData = req.body;
      }
    }

    const { title, organization, issueDate, credentialId, credentialUrl, image, skills } = bodyData;

    const certification = await Certification.findById(req.params.id);
    if (!certification) {
      return res.status(404).json({ 
        message: 'Certification not found' 
      });
    }

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
      // Merge with existing images or replace
      certification.images = [...(certification.images || []), ...imageUrls];
      if (imageUrls.length > 0 && !image) {
        certification.image = imageUrls[0];
      }
    }

    certification.title = title !== undefined ? title : certification.title;
    certification.organization = organization !== undefined ? organization : certification.organization;
    certification.issueDate = issueDate !== undefined ? issueDate : certification.issueDate;
    certification.credentialId = credentialId !== undefined ? credentialId : certification.credentialId;
    certification.credentialUrl = credentialUrl !== undefined ? credentialUrl : certification.credentialUrl;
    certification.image = image !== undefined ? image : certification.image;
    certification.skills = Array.isArray(skills) ? skills : (typeof skills === 'string' ? JSON.parse(skills) : certification.skills);

    await certification.save();
    res.json({ 
      message: 'Certification updated successfully', 
      certification 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Delete certification
export const deleteCertification = async (req, res) => {
  try {
    const certification = await Certification.findByIdAndDelete(req.params.id);
    if (!certification) {
      return res.status(404).json({ 
        message: 'Certification not found' 
      });
    }
    res.json({ 
      message: 'Certification deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

