const Blog = () => {
  return (
    <div className="min-h-screen w-full bg-blue-50 pt-32 px-4">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-blue-600 mb-4 text-center">
          My Blog
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Here I share what I learn and the projects I work on.
        </p>

        <div className="flex flex-col gap-4">
          <div className="border border-gray-300 p-4 rounded-md hover:shadow transition">
            <h2 className="text-lg font-semibold text-gray-800">
              My First Web Project
            </h2>
            <p className="text-gray-600 mt-1 text-sm">
              I started learning Next.js and built my first portfolio website.
            </p>
          </div>

          <div className="border border-gray-300 p-4 rounded-md hover:shadow transition">
            <h2 className="text-lg font-semibold text-gray-800">
              Learning Tailwind CSS
            </h2>
            <p className="text-gray-600 mt-1 text-sm">
              Tailwind makes styling fast and enjoyable. I’m exploring new ways to make my designs cleaner.
            </p>
          </div>

          <div className="border border-gray-300 p-4 rounded-md hover:shadow transition">
            <h2 className="text-lg font-semibold text-gray-800">
              Responsive Design Tips
            </h2>
            <p className="text-gray-600 mt-1 text-sm">
              I learned how to make websites look good on all screen sizes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
