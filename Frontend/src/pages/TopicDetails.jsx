
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import API from "../api/api";

export default function TopicDetails() {
  const { topicName } = useParams();

  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch topic from MongoDB
  useEffect(() => {
    let isActive = true;

    const fetchTopic = async () => {
      try {
        setLoading(true);
        setError("");
        setTopic(null);

        const response = await API.get(
          `/topics/${encodeURIComponent(topicName)}`
        );

        if (isActive) {
          setTopic(response.data.topic);
        }
      } catch (error) {
        console.error("Fetch topic error:", error);

        if (isActive) {
          setError(
            error.response?.status === 404
              ? "Topic not found."
              : "Failed to load topic. Please try again."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchTopic();

    return () => {
      isActive = false;
    };
  }, [topicName]);

  // Loading UI
  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f9ff]">
        <Navbar />
        <div className="py-24 text-center">
          <p className="font-semibold text-blue-600">
            Loading topic...
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  // Error / Not Found UI
  if (error || !topic) {
    return (
      <div className="min-h-screen bg-[#f5f9ff]">
        <Navbar />

        <main className="mx-auto max-w-[1000px] px-5 py-20">
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-slate-900">
              {error || "Topic not found"}
            </h1>

            <p className="mt-2 text-slate-500">
              This topic is not available right now.
            </p>

            <Link
              to="/"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white"
            >
              Back to Home
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const backLink = `/subjects/${topic.subject.toLowerCase()}`;

  return (
    <div className="min-h-screen bg-[#f5f9ff]">
      <Navbar />

      <main className="mx-auto max-w-[1000px] px-5 py-10 sm:px-8">

        {/* Back Button */}
        <Link
          to={backLink}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          ← Back to {topic.subject}
        </Link>

        {/* Topic Header */}
        <div className="mt-6">
          <p className="text-sm font-semibold text-blue-600">
            {topic.subject} / {topic.chapter}
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-[#10183d]">
            {topic.title}
          </h1>

          {topic.description && (
            <p className="mt-4 text-sm leading-7 text-slate-600">
              {topic.description}
            </p>
          )}
        </div>

        {/* Video Lecture */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-[#10183d]">
            Video Lecture
          </h2>

          {topic.videoUrl ? (
            <video
              src={topic.videoUrl}
              controls
              controlsList="nodownload"
              disablePictureInPicture
              playsInline
              onContextMenu={(e) => e.preventDefault()}
              className="aspect-video w-full rounded-xl bg-black"
            />
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-xl bg-slate-900 p-5 text-center text-white">
              Teacher's lecture video will appear here.
            </div>
          )}
        </section>

        {/* Study Material / PDF */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">

          <p className="text-xs font-bold tracking-widest text-blue-600">
            STUDY MATERIAL
          </p>

          <h2 className="mt-2 text-2xl font-extrabold text-[#10183d]">
            {topic.title} — Study Notes
          </h2>

          {topic.description ? (
            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {topic.description}
              </p>
            </div>
          ) : (
            <p className="mt-5 text-sm text-slate-500">
              Study notes will be available soon.
            </p>
          )}

          {/* PDF / Sheet Viewer */}
          {topic.sheetUrl && (
            <div className="mt-8">
              <h3 className="mb-4 font-bold text-slate-900">
                PDF / Study Sheet
              </h3>

              <div className="overflow-hidden rounded-xl border border-slate-200">
                <iframe
                  src={`${topic.sheetUrl}#toolbar=0&navpanes=0`}
                  title={`${topic.title} Study Material`}
                  className="h-[600px] w-full"
                  loading="lazy"
                  onContextMenu={(e) => e.preventDefault()}
                />
              </div>

              <p className="mt-3 text-xs text-slate-500">
                Study material is available for online viewing.
              </p>
            </div>
          )}

        </section>

      </main>

      <Footer />
    </div>
  );
}
