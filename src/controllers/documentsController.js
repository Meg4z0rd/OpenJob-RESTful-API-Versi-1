const path = require('path');
const multer = require('multer');
const DocumentsService = require('../services/documentsService');
const { InvariantError } = require('../utils/errors');

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

const DocumentsController = {
  uploadMiddleware: upload.single('document'),

  async create(req, res, next) {
    try {
      if (!req.file) {
        throw new InvariantError('Document file is required');
      }

      const userId = req.userId;
      const { originalname, filename, mimetype, size } = req.file;
      const fileUrl = `/uploads/${filename}`;

      const documentId = await DocumentsService.addDocument({
        user_id: userId,
        filename: originalname,
        file_url: fileUrl,
        mime_type: mimetype,
        file_size: size,
      });

      return res.status(201).json({
        status: 'success',
        message: 'Document uploaded successfully',
        data: { id: documentId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const documents = await DocumentsService.getDocuments();

      return res.status(200).json({
        status: 'success',
        data: { documents },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const document = await DocumentsService.getDocumentById(id);

      return res.status(200).json({
        status: 'success',
        data: { document },
      });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await DocumentsService.deleteDocument(id);

      return res.status(200).json({
        status: 'success',
        message: 'Document deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = DocumentsController;
