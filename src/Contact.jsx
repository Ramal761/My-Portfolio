

function Contact() {
  return (
    <div
      id="contact"
      className="min-h-screen relative text-white px-5 sm:px-10 md:px-16 lg:px-24 py-16 md:py-28 overflow-hidden"
    >

      {/* Background */}
      <div className="absolute inset-0 bg-gray-900"></div>

      {/* Content */}
      <div className="relative z-10">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-20">

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Contact Me
          </h1>

          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-2">
            Let's build something amazing together. I'm open for freelance work,
            internships, and frontend development opportunities.
          </p>

        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-14">

          {/* LEFT INFO */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl hover:scale-[1.01] transition">

            <h2 className="text-2xl sm:text-3xl font-bold mb-7 sm:mb-10 text-blue-400">
              Get In Touch
            </h2>

            <Info title="Email" value="ramalmurtaza@example.com" />
            <Info title="Phone" value="+92 307 2357747" />
            <Info title="Location" value="Rahim Yar Khan, Pakistan" />
            <Info
              title="Availability"
              value="Freelance / Internship / Remote Jobs"
            />

          </div>

          {/* RIGHT FORM */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl hover:scale-[1.01] transition">

            <h2 className="text-2xl sm:text-3xl font-bold mb-7 sm:mb-10 text-purple-400">
              Send Message
            </h2>

            <form className="space-y-5 sm:space-y-6">

              <Input placeholder="Your Name" />
              <Input placeholder="Your Email" />
              <Textarea placeholder="Write your message..." />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-3 sm:py-4 rounded-xl font-semibold hover:opacity-90 transition text-base sm:text-lg"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

/* Info Row */
function Info({ title, value }) {
  return (
    <div className="mb-6 sm:mb-8">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-1">{title}</h3>
      <p className="text-gray-300 text-sm sm:text-base break-words">{value}</p>
    </div>
  );
}

/* Input */
function Input({ placeholder }) {
  return (
    <input
      placeholder={placeholder}
      className="w-full bg-gray-900/70 border border-gray-700 rounded-xl px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-blue-500 transition text-sm sm:text-base"
    />
  );
}

/* Textarea */
function Textarea({ placeholder }) {
  return (
    <textarea
      rows="5"
      placeholder={placeholder}
      className="w-full bg-gray-900/70 border border-gray-700 rounded-xl px-4 sm:px-5 py-3 sm:py-4 outline-none focus:border-purple-500 transition resize-none text-sm sm:text-base"
    ></textarea>
  );
}

export default Contact;






// function Contact() {
//   return (
//     <div
//       id="contact"
//       className="min-h-screen relative text-white px-30 py-28 overflow-hidden"
//     >

//       {/* 🌈 Background Glow */}
//       <div className="absolute inset-0 bg-gray-900"></div>

      

//       {/* Content */}
//       <div className="relative z-10">

//         {/* Heading */}
//         <div className="text-center mb-20">

//           <h1 className="text-6xl font-bold mb-6">
//             Contact Me
//           </h1>

//           <p className="text-gray-300 text-lg max-w-2xl mx-auto">
//             Let’s build something amazing together. I’m open for freelance work,
//             internships, and frontend development opportunities.
//           </p>

//         </div>

//         {/* Main Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

//           {/* LEFT INFO */}
//           <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl hover:scale-[1.01] transition">

//             <h2 className="text-3xl font-bold mb-10 text-blue-400">
//               Get In Touch
//             </h2>

//             <Info title="Email" value="ramalmurtaza@example.com" />
//             <Info title="Phone" value="+92 307 2357747" />
//             <Info title="Location" value="Rahim Yar Khan, Pakistan" />
//             <Info
//               title="Availability"
//               value="Freelance / Internship / Remote Jobs"
//             />

//           </div>

//           {/* RIGHT FORM */}
//           <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl hover:scale-[1.01] transition">

//             <h2 className="text-3xl font-bold mb-10 text-purple-400">
//               Send Message
//             </h2>

//             <form className="space-y-6">

//               <Input placeholder="Your Name" />
//               <Input placeholder="Your Email" />
//               <Textarea placeholder="Write your message..." />

//               <button
//                 className="w-full bg-gradient-to-r from-blue-500 to-purple-600 py-4 rounded-xl font-semibold hover:opacity-90 transition"
//               >
//                 Send Message
//               </button>

//             </form>

//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

// /* 🔥 Info Row */
// function Info({ title, value }) {
//   return (
//     <div className="mb-8">
//       <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
//       <p className="text-gray-300">{value}</p>
//     </div>
//   );
// }

// /* 🔥 Input */
// function Input({ placeholder }) {
//   return (
//     <input
//       placeholder={placeholder}
//       className="w-full bg-gray-900/70 border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-blue-500 transition"
//     />
//   );
// }

// /* 🔥 Textarea */
// function Textarea({ placeholder }) {
//   return (
//     <textarea
//       rows="6"
//       placeholder={placeholder}
//       className="w-full bg-gray-900/70 border border-gray-700 rounded-xl px-5 py-4 outline-none focus:border-purple-500 transition resize-none"
//     ></textarea>
    
//   );
// }

// export default Contact;