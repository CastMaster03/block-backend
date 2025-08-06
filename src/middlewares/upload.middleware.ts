import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1000000);
    console.log('uniqueName', uniqueName);
    const extension = path.extname(file.originalname);
    console.log('extension', extension);
    cb(null, uniqueName + extension);
  },
});

const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
  const allowedExtensions = /jpeg|jpg|png|gif|mp4|mov|webm/;
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'video/mp4',
    'video/quicktime',
    'video/webm',
  ];

  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
  console.log('ext', ext);
  const isExtensionValid = allowedExtensions.test(ext);
  console.log('isExtensionValid', isExtensionValid);
  const isMimeValid = allowedMimeTypes.includes(file.mimetype);
  console.log('isMimeValid', isMimeValid);

  if (isExtensionValid && isMimeValid) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file type'));
  }
};


const upload = multer({ storage, fileFilter,limits: {
    // fileSize: 20 * 1024 * 1024
  } 
});

export default upload;
