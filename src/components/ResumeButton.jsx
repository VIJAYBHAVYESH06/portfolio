export default function ResumeButton() {
  return (
    <div className="my-6">
      <a
        href="/resume.pdf"
        download
        className="px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition"
      >
        Download Resume
      </a>
    </div>
  );
}
