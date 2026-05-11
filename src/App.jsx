


import { useState, useEffect } from "react";

import BrushIcon from "@mui/icons-material/Brush";
import CodeIcon from "@mui/icons-material/Code";
import WebIcon from "@mui/icons-material/Web";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import StorageIcon from "@mui/icons-material/Storage";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

function App() {

  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  /* ACTIVE NAVBAR ON SCROLL */
  useEffect(() => {

    const handleScroll = () => {

      const sections = [
        "home",
        "about",
        "services",
        "skills",
        "projects",
        "contact",
      ];

      const scrollPosition = window.scrollY + 200;

      sections.forEach((section) => {

        const element = document.getElementById(section);

        if (element) {

          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  const navLinks = ["home", "about", "services", "skills", "projects", "contact"];

  return (
    <>

      {/* NAVBAR */}
      <div className="fixed top-0 w-full z-50 bg-gradient-to-r from-blue-950 to-gray-900 text-white shadow-lg">

        <div className="flex items-center justify-between px-6 md:px-16 lg:px-24 py-5">

          {/* LOGO */}
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
            RM
          </div>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex space-x-6 lg:space-x-8 text-base lg:text-lg">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className={`pb-1 capitalize transition duration-300 ${
                    active === link
                      ? "border-b-2 border-blue-400 text-blue-400"
                      : "hover:text-blue-400"
                  }`}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* HIRE ME BUTTON - Desktop */}
          <a
            href="#contact"
            className="hidden md:block bg-purple-600 hover:bg-white hover:text-black px-5 py-2 rounded-lg font-medium transition duration-300"
          >
            Hire Me
          </a>

          {/* HAMBURGER ICON - Mobile */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
          </button>

        </div>

        {/* MOBILE DROPDOWN MENU */}
        {menuOpen && (
          <div className="md:hidden bg-blue-950 px-6 pb-6 flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() => setMenuOpen(false)}
                className={`capitalize text-lg transition duration-300 ${
                  active === link
                    ? "text-blue-400 border-l-4 border-blue-400 pl-2"
                    : "hover:text-blue-400"
                }`}
              >
                {link}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-purple-600 hover:bg-white hover:text-black px-5 py-2 rounded-lg font-medium transition duration-300 text-center"
            >
              Hire Me
            </a>
          </div>
        )}

      </div>

      {/* HOME SECTION */}
      <div
        id="home"
        className="text-white min-h-screen bg-gradient-to-r from-blue-950 to-gray-900 pt-28 md:pt-36 lg:pt-40"
      >

        <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 gap-10 pb-16">

          {/* LEFT CONTENT */}
          <div className="w-full md:w-1/2 text-center md:text-left">

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-5 leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent">
                Ramal Murtaza
              </span>
            </h1>

            <h2 className="text-lg sm:text-xl lg:text-3xl text-gray-300 mb-6">
              Frontend Developer | React.js Expert | Responsive Web Designer
            </h2>

            <p className="text-gray-400 text-base lg:text-lg leading-relaxed mb-8">
              I am a passionate frontend developer who loves creating
              modern, responsive, and user-friendly websites using
              React.js and Tailwind CSS.
            </p>

            <div className="flex gap-5 justify-center md:justify-start">
              <a
                href="#contact"
                className="bg-purple-600 hover:bg-white hover:text-black px-6 py-3 rounded-xl transition duration-300 font-medium"
              >
                Let's Talk
              </a>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end md:pr-10 lg:pr-20">

            <div className="relative">

              <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

              <img
                src="src/assets/WhatsApp Image 2026-05-06 at 2.57.38 AM.jpeg"
                alt="Profile"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] object-cover object-top rounded-full border-4 border-blue-500 shadow-2xl transition duration-500 hover:scale-105 hover:-translate-y-2"
              />

            </div>

          </div>

        </div>
      </div>

      {/* ABOUT */}
      <About />

      {/* SERVICES */}
      <div
        id="services"
        className="min-h-screen bg-blue-950 text-white px-6 md:px-16 lg:px-24 py-20 md:py-24"
      >

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-12 md:mb-16">
          Services I Offer
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">

          {/* CARD 1 */}
          <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/20 mb-5">
              <BrushIcon className="text-white" style={{ fontSize: 30 }} />
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              UI/UX Design
            </h3>

            <p className="text-gray-300 leading-relaxed">
              I design clean, modern, and user-friendly interfaces with
              focus on usability, creativity, and smooth user experiences.
            </p>

          </div>

          {/* CARD 2 */}
          <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/20 mb-5">
              <WebIcon className="text-white" style={{ fontSize: 30 }} />
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              Web Design
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Responsive and visually attractive websites optimized for
              all devices and modern digital experiences.
            </p>

          </div>

          {/* CARD 3 */}
          <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/20 mb-5">
              <CodeIcon className="text-white" style={{ fontSize: 30 }} />
            </div>

            <h3 className="text-2xl font-semibold mb-4">
              Frontend Development
            </h3>

            <p className="text-gray-300 leading-relaxed">
              Fast and interactive web applications using React.js,
              Tailwind CSS, and modern frontend technologies.
            </p>

          </div>

          {/* RESPONSIVE */}
          <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500/20 mb-4">
              <PhoneIphoneIcon className="text-white" style={{ fontSize: 30 }} />
            </div>

            <h3 className="text-xl font-semibold mb-2">Responsive Design</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Fully responsive websites for mobile, tablet, and desktop screens with perfect UI adaptation.
              Every layout is carefully designed to adjust smoothly on all screen sizes.
            </p>

          </div>

          {/* BACKEND */}
          <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500/20 mb-4">
              <StorageIcon className="text-white" style={{ fontSize: 30 }} />
            </div>

            <h3 className="text-xl font-semibold mb-2">Backend Basics</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              I develop REST APIs using Node.js & Express for smooth frontend-backend communication.
            </p>

          </div>

          {/* PERFORMANCE */}
          <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500/20 mb-4">
              <RocketLaunchIcon className="text-white" style={{ fontSize: 30 }} />
            </div>

            <h3 className="text-xl font-semibold mb-2">Performance Optimization</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              I optimize websites for speed, SEO, and performance to ensure fast loading and better ranking.
            </p>

          </div>

        </div>

      </div>

      {/* SKILLS */}
      <Skills />

      {/* PROJECTS */}
      <Projects />

      {/* CONTACT */}
      <Contact />

    </>
  );
}

export default App;



























// import { useState, useEffect } from "react";

// import BrushIcon from "@mui/icons-material/Brush";
// import CodeIcon from "@mui/icons-material/Code";
// import WebIcon from "@mui/icons-material/Web";
// import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
// import StorageIcon from "@mui/icons-material/Storage";
// import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";

// import About from "./About";
// import Skills from "./Skills";
// import Projects from "./Projects";
// import Contact from "./Contact";

// function App() {

//   const [active, setActive] = useState("home");

//   /* ACTIVE NAVBAR ON SCROLL */
//   useEffect(() => {

//     const handleScroll = () => {

//       const sections = [
//         "home",
//         "about",
//         "services",
//         "skills",
//         "projects",
//         "contact",
//       ];

//       const scrollPosition = window.scrollY + 200;

//       sections.forEach((section) => {

//         const element = document.getElementById(section);

//         if (element) {

//           const offsetTop = element.offsetTop;
//           const offsetHeight = element.offsetHeight;

//           if (
//             scrollPosition >= offsetTop &&
//             scrollPosition < offsetTop + offsetHeight
//           ) {
//             setActive(section);
//           }
//         }
//       });
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);

//   }, []);

//   return (
//     <>

//       {/* NAVBAR */}
//       <div className="fixed top-0 w-full z-50 bg-gradient-to-r from-blue-950 to-gray-900 text-white shadow-lg">

//         <div className="flex items-center justify-between px-30 py-6">

//           {/* LOGO */}
//           <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
//             RM
//           </div>

//           {/* MENU */}
//           <ul className="flex space-x-8 text-lg">

//             <li>
//               <a
//                 href="#home"
//                 className={`pb-1 transition duration-300 ${
//                   active === "home"
//                     ? "border-b-2 border-blue-400 text-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 Home
//               </a>
//             </li>

//             <li>
//               <a
//                 href="#about"
//                 className={`pb-1 transition duration-300 ${
//                   active === "about"
//                     ? "border-b-2 border-blue-400 text-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 About
//               </a>
//             </li>

//             <li>
//               <a
//                 href="#services"
//                 className={`pb-1 transition duration-300 ${
//                   active === "services"
//                     ? "border-b-2 border-blue-400 text-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 Services
//               </a>
//             </li>

//             <li>
//               <a
//                 href="#skills"
//                 className={`pb-1 transition duration-300 ${
//                   active === "skills"
//                     ? "border-b-2 border-blue-400 text-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 Skills
//               </a>
//             </li>

//             <li>
//               <a
//                 href="#projects"
//                 className={`pb-1 transition duration-300 ${
//                   active === "projects"
//                     ? "border-b-2 border-blue-400 text-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 Projects
//               </a>
//             </li>

//             <li>
//               <a
//                 href="#contact"
//                 className={`pb-1 transition duration-300 ${
//                   active === "contact"
//                     ? "border-b-2 border-blue-400 text-blue-400"
//                     : "hover:text-blue-400"
//                 }`}
//               >
//                 Contact
//               </a>
//             </li>

//           </ul>

//           {/* BUTTON */}
          
//           <a
//   href="#contact"
//   className="bg-purple-600 hover:bg-white hover:text-black px-5 py-2 rounded-lg font-medium transition duration-300"
// >
//   Hire Me
// </a>

//         </div>
//       </div>

//       {/* HOME SECTION */}
//       <div
//         id="home"
//         className="text-white min-h-screen bg-gradient-to-r from-blue-950 to-gray-900 pt-40"
//       >

//         <div className="flex flex-row items-center justify-between px-30">

//           {/* LEFT CONTENT */}
//           <div className="w-1/2">

//             <h1 className="text-7xl font-bold mb-5 leading-tight">
//               Hi, I'm{" "}
//               <span className="bg-gradient-to-r from-blue-500 to-pink-500 bg-clip-text text-transparent">
//                 Ramal Murtaza
//               </span>
//             </h1>

//             <h2 className="text-3xl text-gray-300 mb-6">
//               Frontend Developer | React.js Expert | Responsive Web Designer
//             </h2>

//             <p className="text-gray-400 text-lg leading-relaxed mb-8">
//               I am a passionate frontend developer who loves creating
//               modern, responsive, and user-friendly websites using
//               React.js and Tailwind CSS.
//             </p>

//             <div className="flex gap-5">
//                <a href="#contact"
     
//                className="bg-purple-600 hover:bg-white hover:text-black px-6 py-3 rounded-xl transition duration-300 font-medium">
//                 Let's Talk
//               </a>

              

//             </div>

//           </div>

//           {/* RIGHT IMAGE */}
//           <div className="w-1/2 flex justify-end pr-20">

//             <div className="relative">

//               <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full"></div>

//               <img
//                 src="src/assets/WhatsApp Image 2026-05-06 at 2.57.38 AM.jpeg"
//                 alt="Profile"
//                 className="relative w-[420px] h-[420px] object-cover object-top rounded-full border-4 border-blue-500 shadow-2xl transition duration-500 hover:scale-105 hover:-translate-y-2"
//               />

//             </div>

//           </div>

//         </div>
//       </div>

//       {/* ABOUT */}
//       <About />

//       {/* SERVICES */}
//       <div
//         id="services"
//         className="min-h-screen bg-blue-950 text-white px-30 py-24"
//       >

//         <h1 className="text-6xl font-bold text-center mb-16">
//           Services I Offer
//         </h1>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

//           {/* CARD 1 */}
//           <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

//             <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/20 mb-5">
//               <BrushIcon className="text-white" style={{ fontSize: 30 }} />
//             </div>

//             <h3 className="text-2xl font-semibold mb-4">
//               UI/UX Design
//             </h3>

//             <p className="text-gray-300 leading-relaxed">
//               I design clean, modern, and user-friendly interfaces with
//               focus on usability, creativity, and smooth user experiences.
//             </p>

//           </div>

//           {/* CARD 2 */}
//           <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

//             <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/20 mb-5">
//               <WebIcon className="text-white" style={{ fontSize: 30 }} />
//             </div>

//             <h3 className="text-2xl font-semibold mb-4">
//               Web Design
//             </h3>

//             <p className="text-gray-300 leading-relaxed">
//               Responsive and visually attractive websites optimized for
//               all devices and modern digital experiences.
//             </p>

//           </div>

//           {/* CARD 3 */}
//           <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

//             <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/20 mb-5">
//               <CodeIcon className="text-white" style={{ fontSize: 30 }} />
//             </div>

//             <h3 className="text-2xl font-semibold mb-4">
//               Frontend Development
//             </h3>

//             <p className="text-gray-300 leading-relaxed">
//               Fast and interactive web applications using React.js,
//               Tailwind CSS, and modern frontend technologies.
//             </p>

//           </div>

//            {/* RESPONSIVE */}
//         <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

//           <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500/20 mb-4">
//             <PhoneIphoneIcon className="text-white" style={{ fontSize: 30 }} />
//           </div>

//           <h3 className="text-xl font-semibold mb-2">Responsive Design</h3>
//           <p className="text-gray-300 text-sm leading-relaxed">
// Fully responsive websites for mobile, tablet, and desktop screens with perfect UI adaptation.
//     Every layout is carefully designed to adjust smoothly on all screen sizes          </p>

//         </div>

//         {/* BACKEND */}
//         <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

//           <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500/20 mb-4">
//             <StorageIcon className="text-white" style={{ fontSize: 30 }} />
//           </div>

//           <h3 className="text-xl font-semibold mb-2">Backend Basics</h3>
//           <p className="text-gray-300 text-sm leading-relaxed">
//             I develop REST APIs using Node.js & Express for smooth frontend-backend communication.
//           </p>

//         </div>

//         {/* PERFORMANCE */}
//         <div className="bg-gray-800/60 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300">

//           <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-500/20 mb-4">
//             <RocketLaunchIcon className="text-white" style={{ fontSize: 30 }} />
//           </div>

//           <h3 className="text-xl font-semibold mb-2">Performance Optimization</h3>
//           <p className="text-gray-300 text-sm leading-relaxed">
//             I optimize websites for speed, SEO, and performance to ensure fast loading and better ranking.
//           </p>

//         </div>

//         </div>

//       </div>

//       {/* SKILLS */}
//       <Skills />

//       {/* PROJECTS */}
//       <Projects />

//       {/* CONTACT */}
//       <Contact />

//     </>
//   );
// }

// export default App;





















