import Project from '../models/Project.js';

// Get all projects
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Get single project
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ 
        message: 'Project not found' 
      });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Create project
export const createProject = async (req, res) => {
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

    const { title, description, image, tags, status, liveUrl, githubUrl, category, featured } = bodyData;

    if (!title || !description) {
      return res.status(400).json({ 
        message: 'Title and description are required' 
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

    const project = new Project({
      title,
      description,
      image: singleImage,
      images: imageUrls,
      tags: Array.isArray(tags) ? (typeof tags === 'string' ? JSON.parse(tags) : tags) : [],
      status: status || 'in-progress',
      liveUrl: liveUrl || '',
      githubUrl: githubUrl || '',
      category: category || '',
      featured: featured === 'true' || featured === true,
    });

    await project.save();
    res.status(201).json({ 
      message: 'Project created successfully', 
      project 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Update project
export const updateProject = async (req, res) => {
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

    const { title, description, image, tags, status, liveUrl, githubUrl, category, featured } = bodyData;

    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ 
        message: 'Project not found' 
      });
    }

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      const imageUrls = req.files.map(file => `/uploads/${file.filename}`);
      // Merge with existing images or replace
      project.images = [...(project.images || []), ...imageUrls];
      if (imageUrls.length > 0 && !image) {
        project.image = imageUrls[0];
      }
    }

    project.title = title !== undefined ? title : project.title;
    project.description = description !== undefined ? description : project.description;
    project.image = image !== undefined ? image : project.image;
    project.tags = Array.isArray(tags) ? tags : (typeof tags === 'string' ? JSON.parse(tags) : project.tags);
    project.status = status !== undefined ? status : project.status;
    project.liveUrl = liveUrl !== undefined ? liveUrl : project.liveUrl;
    project.githubUrl = githubUrl !== undefined ? githubUrl : project.githubUrl;
    project.category = category !== undefined ? category : project.category;
    project.featured = featured !== undefined ? (featured === 'true' || featured === true) : project.featured;

    await project.save();
    res.json({ 
      message: 'Project updated successfully', 
      project 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// Delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ 
        message: 'Project not found' 
      });
    }
    res.json({ 
      message: 'Project deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

