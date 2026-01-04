import Experience from '../models/Experience.js';

// Get all experiences
export const getAllExperiences = async (req, res) => {
  try {
    const experiences = await Experience.find().sort({ startDate: -1 });
    res.json(experiences);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get single experience
export const getExperienceById = async (req, res) => {
  try {
    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ 
        message: 'Experience not found' 
      });
    }
    res.json(experience);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Create experience
export const createExperience = async (req, res) => {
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

    const { role, company, startDate, endDate, current, responsibilities, techStack } = bodyData;

    if (!role || !company) {
      return res.status(400).json({ 
        message: 'Role and company are required' 
      });
    }

    // Handle uploaded images
    const imageUrls = [];
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        imageUrls.push(`/uploads/${file.filename}`);
      });
    }

    const experience = new Experience({
      role,
      company,
      startDate: startDate || '',
      endDate: current ? '' : (endDate || ''),
      current: current === 'true' || current === true,
      responsibilities: Array.isArray(responsibilities) ? (typeof responsibilities === 'string' ? JSON.parse(responsibilities) : responsibilities) : [],
      techStack: Array.isArray(techStack) ? (typeof techStack === 'string' ? JSON.parse(techStack) : techStack) : [],
      images: imageUrls,
    });

    await experience.save();
    res.status(201).json({ 
      message: 'Experience created successfully', 
      experience 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Update experience
export const updateExperience = async (req, res) => {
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

    const { role, company, startDate, endDate, current, responsibilities, techStack } = bodyData;

    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ 
        message: 'Experience not found' 
      });
    }

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
      // Merge with existing images or replace
      experience.images = [...(experience.images || []), ...imageUrls];
    }

    experience.role = role !== undefined ? role : experience.role;
    experience.company = company !== undefined ? company : experience.company;
    experience.startDate = startDate !== undefined ? startDate : experience.startDate;
    experience.current = current !== undefined ? (current === 'true' || current === true) : experience.current;
    experience.endDate = experience.current ? '' : (endDate !== undefined ? endDate : experience.endDate);
    experience.responsibilities = Array.isArray(responsibilities) ? responsibilities : (typeof responsibilities === 'string' ? JSON.parse(responsibilities) : experience.responsibilities);
    experience.techStack = Array.isArray(techStack) ? techStack : (typeof techStack === 'string' ? JSON.parse(techStack) : experience.techStack);

    await experience.save();
    res.json({ 
      message: 'Experience updated successfully', 
      experience 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Delete experience
export const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({ 
        message: 'Experience not found' 
      });
    }
    res.json({ 
      message: 'Experience deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

