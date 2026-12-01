const Topic = require("../models/topic.model");

// Create a new topic
const createTopic = async (req, res) => {
  try {
    const {
      title,
      slug,
      subject,
      chapter,
      description,
      videoUrl,
      sheetUrl,
      isPublished,
    } = req.body;

    // Validate required fields
    if (!title || !slug || !subject || !chapter) {
      return res.status(400).json({
        success: false,
        message: "Title, slug, subject and chapter are required.",
      });
    }

    // Check whether slug already exists
    const existingTopic = await Topic.findOne({ slug });

    if (existingTopic) {
      return res.status(409).json({
        success: false,
        message: "A topic with this slug already exists.",
      });
    }

    // Save topic in MongoDB
    const topic = await Topic.create({
      title,
      slug,
      subject,
      chapter,
      description,
      videoUrl,
      sheetUrl,
      isPublished,
    });

    return res.status(201).json({
      success: true,
      message: "Topic created successfully.",
      topic,
    });
  } catch (error) {
    console.error("Create topic error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
      error: error
    });
  }
};

// Get all topics
const getAllTopics = async (req, res) => {
  try {
    const topics = await Topic.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: topics.length,
      topics,
    });
  } catch (error) {
    console.error("Get topics error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch topics.",
    });
  }
};

// Get one topic by slug
const getTopicBySlug = async (req, res) => {
  try {
    const topic = await Topic.findOne({
      slug: req.params.slug,
      isPublished: true,
    });

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: "Published topic not found.",
      });
    }

    return res.status(200).json({
      success: true,
      topic,
    });
  } catch (error) {
    console.error("Get topic error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch topic.",
    });
  }
};

// Get chapters and topics by subject
const getTopicsBySubject = async (req, res) => {
  try {
    const { subjectName } = req.params;

    const topics = await Topic.find({
      subject: { $regex: `^${subjectName}$`, $options: "i" },
      isPublished: true,
    }).sort({ chapter: 1, title: 1 });

    const chaptersMap = {};

    topics.forEach((topic) => {
      if (!chaptersMap[topic.chapter]) {
        chaptersMap[topic.chapter] = [];
      }

      chaptersMap[topic.chapter].push({
        _id: topic._id,
        title: topic.title,
        slug: topic.slug,
        description: topic.description,
        videoUrl: topic.videoUrl,
        sheetUrl: topic.sheetUrl,
      });
    });

    const chapters = Object.keys(chaptersMap).map(
      (chapterName, index) => ({
        id: index + 1,
        title: chapterName,
        topics: chaptersMap[chapterName],
      })
    );

    return res.status(200).json({
      success: true,
      subject: subjectName,
      totalChapters: chapters.length,
      chapters,
    });

  } catch (error) {
    console.error("Get topics by subject error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch chapters and topics.",
    });
  }
};

module.exports = {
  createTopic,
  getAllTopics,
  getTopicBySlug,
  getTopicsBySubject,
};
