import Image from "next/image";

const HomePage = () => {
  return (
     <section className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-b from-blue-50 to-white overflow-hidden">
          
          {/* Decorative Background Circles */}
          <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-blue-300 rounded-full opacity-20 animate-pulse"></div>
    
          <div className="relative flex flex-col items-center text-center gap-6 px-4 z-10">
            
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
  I build websites and web apps that look good and work well. I enjoy making
  simple and clean designs that are easy to use for everyone.
</p>
          </div>
        </section>
  );
};

export default HomePage;
