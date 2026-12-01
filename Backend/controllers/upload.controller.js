const imagekit = require("../config/imagekit");

const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a file.",
      });
    }

    const { mimetype, originalname, buffer } = req.file;

    // Allow only video and PDF files
    const isVideo = mimetype.startsWith("video/");
    const isPDF = mimetype === "application/pdf";

    if (!isVideo && !isPDF) {
      return res.status(400).json({
        success: false,
        message: "Only video and PDF files are allowed.",
      });
    }

    const folder = isVideo
      ? "/education-content/videos"
      : "/education-content/pdfs";

    const result = await imagekit.upload({
      file: buffer.toString("base64"),
      fileName: `${Date.now()}-${originalname}`,
      folder,
    });

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully.",
      file: {
        url: result.url,
        fileId: result.fileId,
        name: result.name,
        type: isVideo ? "video" : "pdf",
      },
    });
  } catch (error) {
    console.error("ImageKit upload error:", error);

    return res.status(500).json({
      success: false,
      message: "File upload failed.",
    });
  }
};

module.exports = { uploadFile };