import React, { useState, useEffect } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import {
  Users,
  FileText,
  Video,
  BookOpen,
  Upload,
  LogOut,
  ChevronRight,
  X,
  CheckCircle2,
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const checkhandler = ()=>{
    const token = localStorage.getItem("adminToken");
    if(!token){
      navigate("/admin/login");
    }
  }
  useEffect(()=>{
    checkhandler();
  }, []);




  const [selectedSubject, setSelectedSubject] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const [topics, setTopics] = useState([]);
  const [isLoadingTopics, setIsLoadingTopics] = useState(false);


  const fetchTopics = async () => {
  try {
    setIsLoadingTopics(true);

    const response = await API.get("/topics");

    setTopics(response.data.topics || []);
  } catch (error) {
    console.error(
      "Fetch topics error:",
      error.response?.data || error.message
    );

    setMessage("Failed to load topics.");
  } finally {
    setIsLoadingTopics(false);
  }
};

useEffect(() => {
  fetchTopics();
}, []);

  const [formData, setFormData] = useState({
    chapter: "",
    title: "",
    slug: "",
    description: "",
    pdf: null,
    video: null,
  });

  const [message, setMessage] = useState("");

  // Dummy statistics
  // Later these will come from your backend API
  const stats = [
    {
      title: "Total Users",
      value: "1,248",
      icon: Users,
    },
    {
      title: "Total PDF Notes",
      value: "86",
      icon: FileText,
    },
    {
      title: "Total Videos",
      value: "54",
      icon: Video,
    },
  ];

  const subjects = [
    {
      name: "Physics",
      short: "PHY",
      description: "Physics notes and video lectures",
    },
    {
      name: "Chemistry",
      short: "CHE",
      description: "Chemistry notes and video lectures",
    },
    {
      name: "Mathematics",
      short: "MAT",
      description: "Mathematics notes and video lectures",
    },
  ];

  // Select subject
  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);

    setFormData({
      chapter: "",
      title: "",
      slug: "",
      description: "",
      pdf: null,
      video: null,
    });

    setMessage("");

    // Clear file inputs
    const pdfInput = document.getElementById("pdf-upload");
    const videoInput = document.getElementById("video-upload");

    if (pdfInput) pdfInput.value = "";
    if (videoInput) videoInput.value = "";
  };


  

  // Form input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // PDF select
  const handlePdfChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      setMessage("Please select a PDF file.");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      pdf: file,
    }));

    setMessage("");
  };

  // Video select
  const handleVideoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      setMessage("Please select a valid video file.");
      e.target.value = "";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      video: file,
    }));

    setMessage("");
  };




  // Submit form
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!selectedSubject) {
    setMessage("Please select a subject.");
    return;
  }

  if (!formData.chapter.trim()) {
    setMessage("Please enter chapter name.");
    return;
  }

  if (!formData.title.trim()) {
    setMessage("Please enter a title.");
    return;
  }

  if (!formData.description.trim()) {
    setMessage("Please enter a description.");
    return;
  }

  if (!formData.pdf || !formData.video) {
    setMessage("Please select both PDF and video.");
    return;
  }

  try {
    setIsUploading(true);
    setMessage("Uploading PDF...");

    // 1. Upload PDF to ImageKit
    const pdfData = new FormData();
    pdfData.append("file", formData.pdf);

    const pdfResponse = await API.post("/upload/file", pdfData);
    const sheetUrl = pdfResponse.data.file.url;

    // 2. Upload Video to ImageKit
    setMessage("Uploading video...");

    const videoData = new FormData();
    videoData.append("file", formData.video);

    const videoResponse = await API.post("/upload/file", videoData);
    const videoUrl = videoResponse.data.file.url;

    // 3. Generate topic slug
    const slug = formData.title
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    // 4. Save topic in MongoDB
    setMessage("Saving topic...");

    const topicData = {
      title: formData.title.trim(),
      slug,
      subject: selectedSubject.name,
      chapter: formData.chapter.trim(),
      description: formData.description.trim(),
      videoUrl,
      sheetUrl,
      isPublished: true,
    };

    await API.post("/topics", topicData);

    // 5. Success
    setMessage("Content added successfully!");
    await fetchTopics();

    setFormData({
      chapter: "",
      title: "",
      slug: "",
      description: "",
      pdf: null,
      video: null,
    });

    const pdfInput = document.getElementById("pdf-upload");
    const videoInput = document.getElementById("video-upload");

    if (pdfInput) pdfInput.value = "";
    if (videoInput) videoInput.value = "";

  } catch (error) {
    console.error(
      "Content upload error:",
      error.response?.data || error.message
    );

    setMessage(
      error.response?.data?.message ||
      "Something went wrong while uploading content."
    );
  } finally {
    setIsUploading(false);
  }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-[#07184F]">
      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-[#1477F8] shadow-sm">
              <img
                src="/images/logo.jpeg"
                alt="Logo"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#07184F]">
                Admin Panel
              </h1>

              <p className="hidden text-xs text-slate-500 sm:block">
                Education Management
              </p>
            </div>
          </div>

          {/* Right */}
          <button
            onClick={handleLogout}
            className="group cursor-pointer flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut
              size={17}
              className="transition-transform group-hover:-translate-x-0.5"
            />

            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Welcome */}
        <div className="mb-7">
          <p className="mb-1 text-sm font-medium text-[#1477F8]">
            Welcome back, Admin
          </p>

          <h2 className="text-2xl font-bold tracking-tight text-[#07184F] sm:text-3xl">
            Dashboard
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage your education content from one place.
          </p>
        </div>

        {/* ================= STATS ================= */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-[#07184F]">
                      {stat.value}
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1477F8]/10 text-[#1477F8] transition group-hover:bg-[#1477F8] group-hover:text-white">
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= SUBJECT SECTION ================= */}
        <section className="mt-8">
          <div className="mb-5">
            <h3 className="text-xl font-bold text-[#07184F]">
              Select Subject
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Choose a subject to add notes and video lectures.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {subjects.map((subject) => {
              const isSelected = selectedSubject?.name === subject.name;

              return (
                <button
                  key={subject.name}
                  onClick={() => handleSubjectSelect(subject)}
                  className={`group relative overflow-hidden rounded-2xl border bg-white p-5 text-left transition duration-300 ${
                    isSelected
                      ? "border-[#1477F8] shadow-[0_8px_30px_rgba(20,119,248,0.12)]"
                      : "border-slate-200 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:-translate-y-0.5 hover:border-[#1477F8]/40 hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
                  }`}
                >
                  {/* Selected indicator */}
                  {isSelected && (
                    <div className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[#1477F8] text-white">
                      <CheckCircle2 size={15} />
                    </div>
                  )}

                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-bold transition ${
                        isSelected
                          ? "bg-[#1477F8] text-white"
                          : "bg-[#1477F8]/10 text-[#1477F8] group-hover:bg-[#1477F8] group-hover:text-white"
                      }`}
                    >
                      {subject.short}
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-lg font-bold text-[#07184F]">
                        {subject.name}
                      </h4>

                      <p className="mt-0.5 text-xs leading-5 text-slate-500">
                        {subject.description}
                      </p>
                    </div>

                    <ChevronRight
                      size={19}
                      className={`ml-auto shrink-0 text-slate-400 transition ${
                        isSelected
                          ? "translate-x-0.5 text-[#1477F8]"
                          : "group-hover:translate-x-0.5 group-hover:text-[#1477F8]"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================= CONTENT FORM ================= */}
        {selectedSubject && (
          <section className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_25px_rgba(15,23,42,0.05)]">
              {/* Form Header */}
              <div className="border-b border-slate-100 bg-gradient-to-r from-[#1477F8]/5 to-transparent px-5 py-5 sm:px-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <BookOpen size={18} className="text-[#1477F8]" />

                      <span className="text-sm font-semibold text-[#1477F8]">
                        {selectedSubject.name}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#07184F]">
                      Add Course Content
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Add title, description, PDF notes and video lecture.
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedSubject(null)}
                    className="flex w-fit items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    <X size={16} />
                    Close
                  </button>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-5 sm:p-7">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">


                {/* Chapter */}
<div className="lg:col-span-2">
  <label className="mb-2 block text-sm font-semibold text-[#07184F]">
    Chapter Name
  </label>

  <input
    type="text"
    name="chapter"
    value={formData.chapter}
    onChange={handleChange}
    placeholder={`e.g. ${selectedSubject.name} Chapter 1`}
    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-[#07184F] outline-none transition placeholder:text-slate-400 focus:border-[#1477F8] focus:bg-white focus:ring-4 focus:ring-[#1477F8]/10"
  />
</div>



                  {/* Title */}
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#07184F]">
                      Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder={`e.g. ${selectedSubject.name} - Introduction`}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-[#07184F] outline-none transition placeholder:text-slate-400 focus:border-[#1477F8] focus:bg-white focus:ring-4 focus:ring-[#1477F8]/10"
                    />
                  </div>

                  {/* Slug */}
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#07184F]">
                      Slug
                    </label>

                    <input
                      type="text"
                      name="slug"
                      value={formData.slug}
                      onChange={handleChange}
                      placeholder={`e.g. ${selectedSubject.name}-introduction`}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-[#07184F] outline-none transition placeholder:text-slate-400 focus:border-[#1477F8] focus:bg-white focus:ring-4 focus:ring-[#1477F8]/10"
                    />
                  </div>

                  {/* Description */}
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#07184F]">
                      Description
                    </label>

                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows="4"
                      placeholder="Write a short description about this topic..."
                      className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm leading-6 text-[#07184F] outline-none transition placeholder:text-slate-400 focus:border-[#1477F8] focus:bg-white focus:ring-4 focus:ring-[#1477F8]/10"
                    />
                  </div>

                  {/* PDF Upload */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#07184F]">
                      PDF Notes
                    </label>

                    <label
                      htmlFor="pdf-upload"
                      className={`group flex min-h-[150px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 text-center transition ${
                        formData.pdf
                          ? "border-[#1477F8]/50 bg-[#1477F8]/5"
                          : "border-slate-200 bg-slate-50 hover:border-[#1477F8]/50 hover:bg-[#1477F8]/5"
                      }`}
                    >
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1477F8]/10 text-[#1477F8]">
                        <FileText size={23} />
                      </div>

                      {formData.pdf ? (
                        <>
                          <p className="max-w-full truncate px-4 text-sm font-semibold text-[#07184F]">
                            {formData.pdf.name}
                          </p>

                          <p className="mt-1 text-xs text-green-600">
                            PDF selected
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-[#07184F]">
                            Click to upload PDF
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            PDF files only
                          </p>
                        </>
                      )}
                    </label>

                    <input
                      id="pdf-upload"
                      type="file"
                      accept="application/pdf,.pdf"
                      onChange={handlePdfChange}
                      className="hidden"
                    />
                  </div>

                  {/* Video Upload */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#07184F]">
                      Video Lecture
                    </label>

                    <label
                      htmlFor="video-upload"
                      className={`group flex min-h-[150px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 text-center transition ${
                        formData.video
                          ? "border-[#1477F8]/50 bg-[#1477F8]/5"
                          : "border-slate-200 bg-slate-50 hover:border-[#1477F8]/50 hover:bg-[#1477F8]/5"
                      }`}
                    >
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1477F8]/10 text-[#1477F8]">
                        <Video size={23} />
                      </div>

                      {formData.video ? (
                        <>
                          <p className="max-w-full truncate px-4 text-sm font-semibold text-[#07184F]">
                            {formData.video.name}
                          </p>

                          <p className="mt-1 text-xs text-green-600">
                            Video selected
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-[#07184F]">
                            Click to upload video
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            MP4, WebM, MOV, etc.
                          </p>
                        </>
                      )}
                    </label>

                    <input
                      id="video-upload"
                      type="file"
                      accept="video/*"
                      onChange={handleVideoChange}
                      className="hidden"
                    />
                  </div>
                </div>

                {/* Message */}
                {message && (
                  <div
                    className={`mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                      message.includes("successfully")
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {message.includes("successfully") && (
                      <CheckCircle2 size={17} />
                    )}

                    <span>{message}</span>
                  </div>
                )}

                {/* Submit */}
                <div className="mt-6 flex justify-end">

                  <button
                    type="submit"
                    disabled={isUploading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1477F8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(20,119,248,0.2)] transition hover:bg-[#0869E8] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                    <Upload size={18} />

                    {isUploading ? "Uploading..." : "Add Content"}
                  </button>

                </div>
              </form>
            </div>
          </section>
        )}

        {/* Empty state */}
        {!selectedSubject && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1477F8]/10 text-[#1477F8]">
              <BookOpen size={25} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#07184F]">
              Select a subject
            </h3>

            <p className="mx-auto mt-1 max-w-md text-sm text-slate-500">
              Choose Physics, Chemistry or Maths above to start adding
              educational content.
            </p>
          </div>
        )}




        {/* Uploaded Topics Section */}
<div className="mt-10">
  <div className="mb-5">
    <h2 className="text-2xl font-bold text-gray-800">
      Uploaded Topics
    </h2>
    <p className="mt-1 text-sm text-gray-500">
      Manage all your uploaded educational content.
    </p>
  </div>

  {isLoadingTopics ? (
    <p className="text-gray-500">Loading topics...</p>
  ) : topics.length === 0 ? (
    <p className="text-gray-500">No topics uploaded yet.</p>
  ) : (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {topics.map((topic) => (
        <div
          key={topic._id}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {topic.title}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {topic.subject} · {topic.chapter}
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                topic.isPublished
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {topic.isPublished ? "Published" : "Draft"}
            </span>
          </div>

          <p className="mb-3 text-sm text-gray-600">
            {topic.description}
          </p>

          <p className="text-xs text-gray-400">
            Slug: {topic.slug}
          </p>
        </div>
      ))}
    </div>
  )}
</div>
        
      </main>
    </div>
  );
};

export default AdminDashboard;