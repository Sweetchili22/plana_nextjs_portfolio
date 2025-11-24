import Image from "next/image";

const HomePage = () => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-blue-50 to-white pt-32">
      <div className="flex flex-col items-center text-center gap-6 px-4">
        {/* Profile Image */}
        <div className="rounded-full overflow-hidden shadow-lg border-4 border-blue-200">
          <Image
            src="/profile.jpg"
            width={180}
            height={180}
            alt="Profile"
            className="object-cover"
          />
        </div>

        {/* Name */}
        <h1 className="text-4xl font-bold tracking-tight text-blue-600">
          Michael Dave T. PLANA
        </h1>

        {/* Subtitle */}
        <h2 className="text-lg font-semibold text-gray-700 relative">
          Front-End Developer • UI/UX Enthusiast
          <span className="block h-[3px] w-[80px] bg-blue-400 rounded-full mx-auto mt-2"></span>
        </h2>

        {/* Description */}
        <p className="max-w-xl text-gray-600 leading-relaxed">
          I build simple and responsive web applications. I enjoy creating clean designs
          that are easy to use and look modern.
        </p>
      </div>
    </section>
  );
};

export default HomePage;
