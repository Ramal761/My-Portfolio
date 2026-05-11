function Skills() {
  return (
    <div
      id="skills"
      className="min-h-screen bg-gray-900 text-white px-5 sm:px-10 md:px-16 lg:px-24 py-16 md:py-28"
    >
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center mb-12 md:mb-20">
        My Skills
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">

        <AnimatedCard title="Frontend Developer" color="blue">
          <SkillItem name="HTML5" desc="Semantic structure of web pages" />
          <SkillItem name="CSS / Tailwind" desc="Modern responsive UI design" />
          <SkillItem name="JavaScript" desc="Logic, DOM & interactivity" />
          <SkillItem name="React.js" desc="Component-based architecture" />
          <SkillItem name="Next.js" desc="SEO friendly apps" />
          <SkillItem name="Responsive Design" desc="All device compatibility" />
          <SkillItem name="Cross-Browser Support" desc="Works smoothly on all modern browsers" />
        </AnimatedCard>

        <AnimatedCard title="Tools & Techniques" color="purple">
          <SkillItem name="Git & GitHub" desc="Version control & collaboration" />
          <SkillItem name="VS Code" desc="Primary development environment" />
          <SkillItem name="Node.js" desc="Server-side runtime" />
          <SkillItem name="REST APIs" desc="Data communication system" />
          <SkillItem name="MongoDB" desc="NoSQL database management" />
          <SkillItem name="Firebase" desc="Auth & backend services" />
          <SkillItem name="Figma" desc="UI/UX design & prototyping" />
        </AnimatedCard>

      </div>
    </div>
  );
}

/* ANIMATED CARD */
function AnimatedCard({ title, color, children }) {
  return (
    <div className="relative rounded-3xl overflow-hidden p-[2px]">

      {/* Animated Border */}
      <div
        className={`absolute inset-0 rounded-3xl ${
          color === "blue"
            ? "bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600"
            : "bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600"
        } animate-spin-slow`}
      ></div>

      {/* Inner Card */}
      <div className="relative bg-gray-900 p-6 sm:p-8 md:p-10 lg:p-14 rounded-3xl z-10">

        <h2
          className={`text-2xl sm:text-3xl font-bold mb-6 md:mb-10 ${
            color === "blue" ? "text-blue-400" : "text-purple-400"
          }`}
        >
          {title}
        </h2>

        <div className="space-y-4 sm:space-y-6 text-gray-300">
          {children}
        </div>

      </div>
    </div>
  );
}

/* SKILL ITEM */
function SkillItem({ name, desc }) {
  return (
    <div className="flex gap-3 sm:gap-4 hover:translate-x-2 transition duration-300">

      <div className="w-3 h-3 mt-2 flex-shrink-0 rounded-full bg-blue-400"></div>

      <div>
        <h4 className="text-base sm:text-lg font-semibold text-white">{name}</h4>
        <p className="text-sm text-gray-400 mt-1">{desc}</p>
      </div>

    </div>
  );
}

export default Skills;





































// // function Skills() {
// //   return (
// //     <div
// //       id="skills"
// //       className="min-h-screen bg-gray-900  text-white px-30 py-28"
// //     >
// //       <h1 className="text-6xl font-bold text-center mb-20">
// //         My Skills
// //       </h1>

// //       <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

// //         <AnimatedCard title="Frontend Developer" color="blue">
// //           <SkillItem name="HTML5" desc="Semantic structure of web pages" />
// //           <SkillItem name="CSS / Tailwind" desc="Modern responsive UI design" />
// //           <SkillItem name="JavaScript" desc="Logic, DOM & interactivity" />
// //           <SkillItem name="React.js" desc="Component-based architecture" />
// //           <SkillItem name="Next.js" desc="SEO friendly apps" />
// //           <SkillItem name="Responsive Design" desc="All device compatibility" />
// //             <SkillItem name="Cross-Browser Support" desc="Works smoothly on all modern browsers" />

// //         </AnimatedCard>

// //         <AnimatedCard title="Tools & Techniques" color="purple">
// //           <SkillItem name="Git & GitHub" desc="Version control & collaboration" />
// //           <SkillItem name="VS Code" desc="Primary development environment" />
// //           <SkillItem name="Node.js" desc="Server-side runtime" />
// //           <SkillItem name="REST APIs" desc="Data communication system" />
// //           <SkillItem name="MongoDB" desc="NoSQL database management" />
// //           <SkillItem name="Firebase" desc="Auth & backend services" />
// //           <SkillItem name="Figma" desc="UI/UX design & prototyping" />
// //         </AnimatedCard>

// //       </div>
// //     </div>
// //   );
// // }

// // /* ⭐ FIXED ANIMATED CARD (NO BORDER SPILL) */
// // function AnimatedCard({ title, color, children }) {
// //   return (
// //     <div className="relative rounded-3xl overflow-hidden p-[2px]">

// //       {/* Animated Border */}
// //       <div
// //         className={`absolute inset-0 rounded-3xl ${
// //           color === "blue"
// //             ? "bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600"
// //             : "bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600"
// //         } animate-spin-slow`}
// //       ></div>

// //       {/* Inner Card */}
// //       <div className="relative bg-gray-900 p-14 rounded-3xl z-10">

// //         <h2
// //           className={`text-3xl font-bold mb-10 ${
// //             color === "blue" ? "text-blue-400" : "text-purple-400"
// //           }`}
// //         >
// //           {title}
// //         </h2>

// //         <div className="space-y-6 text-gray-300">
// //           {children}
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// // /* ⭐ SKILL ITEM */
// // function SkillItem({ name, desc }) {
// //   return (
// //     <div className="flex gap-4 hover:translate-x-2 transition duration-300">

// //       <div className="w-3 h-3 mt-2 rounded-full bg-blue-400"></div>

// //       <div>
// //         <h4 className="text-lg font-semibold text-white">{name}</h4>
// //         <p className="text-sm text-gray-400 mt-1">{desc}</p>
// //       </div>

// //     </div>
// //   );
// // }

// // export default Skills;