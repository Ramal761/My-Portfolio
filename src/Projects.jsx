

function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "A modern and responsive e-commerce website built with React.js and Tailwind CSS featuring product listings, shopping cart functionality, category filtering, and a clean user-friendly interface.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      liveLink: "https://e-commerce-website-indol-delta.vercel.app/",
    },
    {
      title: "Blood Donation Website",
      description:
        "A blood donation management platform designed to connect donors and patients efficiently. Includes donor registration, blood group search, responsive UI, and organized dashboard sections.",
      image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4",
      liveLink: "https://blood-organ.vercel.app/",
    },
    {
      title: "Dashboard Website",
      description:
        "An interactive admin dashboard with analytics cards, charts, responsive sidebar navigation, and modern UI components for better data visualization and management.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      liveLink: "https://your-live-link.com",
      githubLink: "https://github.com/yourgithub/dashboard-project",
    },
    {
      title: "College Choice 101",
      description:
        "A college guidance website that helps students explore colleges, programs, and admission information with a responsive and attractive user interface.",
      image: "src/assets/xilprftaxmpgnuxfhjnd.jpg",
      liveLink: "https://collegechoice101.com/",
    },
    {
      title: "Devspot Website",
      description:
        "We transform innovative ideas into powerful digital solutions with modern technologies, creative design, and scalable development. Our team focus on delivering high-quality web and mobile applications that help businesses grow faster in digital world.",
      image: "src/assets/ChatGPT Image May 8, 2026, 11_19_43 AM.png",
      liveLink: "https://devspot-plum.vercel.app/",
    },
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio website showcasing projects, skills, services, and experience with smooth scrolling, animations, responsive layouts, and modern UI design.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      liveLink: "https://my-portfolio-five-teal-94.vercel.app/",
    },
  ];

  return (
    <div
      id="projects"
      className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900 text-white px-5 sm:px-10 md:px-16 lg:px-24 py-16 md:py-28"
    >
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-12 md:mb-20">
        My Projects
      </h1>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500 transition duration-300 hover:scale-105 shadow-xl flex flex-col"
          >

            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 sm:h-52 md:h-56 object-cover hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 md:p-7 flex flex-col flex-1">

              <h2 className="text-xl sm:text-2xl font-bold mb-3 text-blue-400">
                {project.title}
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>

              {/* Buttons */}
              <div className="flex gap-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition text-sm sm:text-base"
                >
                  Live Demo
                </a>
              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Projects;






















// function Projects() {
//   const projects = [
//     {
//       title: "E-Commerce Website",
//       description:
//         "A modern and responsive e-commerce website built with React.js and Tailwind CSS featuring product listings, shopping cart functionality, category filtering, and a clean user-friendly interface.",
//       image:
//         "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
//       liveLink: "https://e-commerce-website-indol-delta.vercel.app/",
//     },

//     {
//       title: "Blood Donation Website",
//       description:
//         "A blood donation management platform designed to connect donors and patients efficiently. Includes donor registration, blood group search, responsive UI, and organized dashboard sections.",
//       image:
//         "https://images.unsplash.com/photo-1615461066841-6116e61058f4",
//       liveLink: "https://blood-organ.vercel.app/",
//     },

//     {
//       title: "Dashboard Website",
//       description:
//         "An interactive admin dashboard with analytics cards, charts, responsive sidebar navigation, and modern UI components for better data visualization and management.",
//       image:
//         "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
//       liveLink: "https://your-live-link.com",
//       githubLink: "https://github.com/yourgithub/dashboard-project",
//     },

//     {
//       title: "College Choice 101 ",
//       description:
//         "A college guidance website that helps students explore colleges, programs, and admission information with a responsive and attractive user interface.",
//       image:
//         "src/assets/xilprftaxmpgnuxfhjnd.jpg",
//       liveLink: "https://collegechoice101.com/",
//     },

//     {
//       title: "Devspot Website",
//       description:
//         " We transform innovative ideas into powerful digital solutions with modern technologies, creative design, and scalable development. Our team focus on delivering high-quality web and mobile applications that help businesses grow faster in  digital world.",
//       image:
//             "src/assets/ChatGPT Image May 8, 2026, 11_19_43 AM.png",

//       liveLink: "https://devspot-plum.vercel.app/",
//     },
//      {
//             title: "Portfolio Website",
//       description:
//         "A personal portfolio website showcasing projects, skills, services, and experience with smooth scrolling, animations, responsive layouts, and modern UI design.",
//       image:
//         "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
//       liveLink: "https://my-portfolio-five-teal-94.vercel.app/",

//     },
//   ];

//   return (
//     <div
//       id="projects"
//       className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-900 text-white px-30 py-28"
//     >
//       {/* Heading */}
//       <h1 className="text-6xl font-bold text-center mb-20">
//         My Projects
//       </h1>

//       {/* Projects Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

//         {projects.map((project, index) => (
//           <div
//             key={index}
//             className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500 transition duration-300 hover:scale-105 shadow-xl"
//           >

//             {/* Image */}
//             <div className="overflow-hidden">
//               <img
//                 src={project.image}
//                 alt={project.title}
//                 className="w-full h-56  hover:scale-110 transition duration-500"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-7">

//               <h2 className="text-2xl font-bold mb-3 text-blue-400">
//                 {project.title}
//               </h2>

//               <p className="text-gray-300 text-sm leading-relaxed mb-6">
//                 {project.description}
//               </p>

//               {/* Buttons */}
//               <div className="flex gap-4">

//                 <a
//                   href={project.liveLink}
//                   target="_blank"
//                   className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition"
//                 >
//                   Live Demo
//                 </a>

               

//               </div>

//             </div>
            

//           </div>
//         ))}

//       </div>
//     </div>
//   );
// }

// export default Projects;