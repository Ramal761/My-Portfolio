

function About() {
  return (
    <div
      id="about"
      className="min-h-screen bg-gray-900 text-white px-5 sm:px-10 md:px-16 lg:px-24 py-20 md:py-28 overflow-hidden relative"
    >

      {/* Background Glow */}
      <div className="absolute w-48 h-48 sm:w-72 sm:h-72 bg-blue-500/20 blur-3xl rounded-full top-20 left-5 sm:left-10"></div>
      <div className="absolute w-48 h-48 sm:w-72 sm:h-72 bg-purple-500/20 blur-3xl rounded-full bottom-10 right-5 sm:right-10"></div>

      {/* Main Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <div className="relative">

            {/* Glow Behind Image */}
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

            <img
              src="src/assets/WhatsApp Image 2026-05-06 at 2.57.38 AM.jpeg"
              alt="About"
              className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-[430px] lg:h-[430px] object-cover object-top rounded-3xl border border-white/10 shadow-2xl hover:scale-105 hover:-translate-y-2 transition duration-500"
            />

          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="text-center lg:text-left">

          {/* Small Heading */}
          <p className="text-blue-400 text-2xl sm:text-3xl font-medium mb-4 sm:mb-5">
            About Me
          </p>

          {/* Paragraph */}
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-5 sm:mb-6">
            I am a passionate frontend developer who enjoys creating
            visually appealing, responsive, and user-friendly websites.
            I specialize in React.js, JavaScript, Tailwind CSS, and
            modern frontend technologies to build clean and interactive
            user interfaces.
          </p>

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10">
            My focus is on delivering modern digital experiences with
            smooth performance, creative UI design, and optimized code.
            I love turning ideas into professional web applications that
            help businesses and users connect effectively in the digital world.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-lg">
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-400 mb-1 sm:mb-2">
                10+
              </h2>
              <p className="text-gray-300 text-sm sm:text-base">
                Projects Completed
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-lg">
              <h2 className="text-3xl sm:text-4xl font-bold text-purple-400 mb-1 sm:mb-2">
                1+
              </h2>
              <p className="text-gray-300 text-sm sm:text-base">
                Years Learning Experience
              </p>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="w-full sm:w-auto text-center bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              Download Resume
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="w-full sm:w-auto text-center border border-white/20 px-8 py-4 rounded-xl hover:border-blue-500 hover:text-blue-400 transition"
            >
              Contact Me
            </a>

          </div>

        </div>

      </div>
    </div>
  );
}

export default About;















// function About() {
//   return (
//     <div
//   id="about"
//   className="min-h-screen bg-gray-900 text-white px-30 py-28 overflow-hidden"
// >

//       {/* Background Glow */}
//       <div className="absolute w-72 h-72 bg-blue-500/20 blur-3xl rounded-full top-20 left-10"></div>
//       <div className="absolute w-72 h-72 bg-purple-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

//       {/* Main Content */}
//       <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

//         {/* LEFT IMAGE */}
//         <div className="flex justify-center">

//           <div className="relative">

//             {/* Glow Behind Image */}
//             <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

//             <img
//               src="src/assets/WhatsApp Image 2026-05-06 at 2.57.38 AM.jpeg"
//               alt="About"
//               className="relative w-[430px] h-[430px] object-cover object-top rounded-3xl border border-white/10 shadow-2xl hover:scale-105 hover:-translate-y-2 transition duration-500"
//             />

//           </div>

//         </div>

//         {/* RIGHT CONTENT */}
//         <div>

//           {/* Small Heading */}
//           <p className="text-blue-400 text-3xl font-medium mb-5">
//             About Me
//           </p>


//           {/* Paragraph */}
//           <p className="text-gray-300 text-lg leading-relaxed mb-6">
//             I am a passionate frontend developer who enjoys creating
//             visually appealing, responsive, and user-friendly websites.
//             I specialize in React.js, JavaScript, Tailwind CSS, and
//             modern frontend technologies to build clean and interactive
//             user interfaces.
//           </p>

//           <p className="text-gray-400 leading-relaxed mb-10">
//             My focus is on delivering modern digital experiences with
//             smooth performance, creative UI design, and optimized code.
//             I love turning ideas into professional web applications that
//             help businesses and users connect effectively in the digital world.
//           </p>

//           {/* Stats */}
//           <div className="grid grid-cols-2 gap-6 mb-10">

//             <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
//               <h2 className="text-4xl font-bold text-blue-400 mb-2">
//                 10+
//               </h2>

//               <p className="text-gray-300">
//                 Projects Completed
//               </p>
//             </div>

//             <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg">
//               <h2 className="text-4xl font-bold text-purple-400 mb-2">
//                 1+
//               </h2>

//               <p className="text-gray-300">
//                 Years Learning Experience
//               </p>
//             </div>

//           </div>

//           {/* Buttons */}
//           <div className="flex gap-5">

//             {/* Resume Button */}
//             <a
//               href="/resume.pdf"
//               download
//               className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300 shadow-lg"
//             >
//               Download Resume
//             </a>

//             {/* Contact Button */}
//             <a
//   href="#contact"
//   className="border border-white/20 px-8 py-4 rounded-xl hover:border-blue-500 hover:text-blue-400 transition"
// >
//   Contact Me
// </a>
            
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default About;