const About = () => {
  const skills = ['Basics C', 'Basics Java', 'Basics HTML', 'Basics CSS'];

  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="w-64 aspect-square rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-500 shadow-2xl">
              <img
                src="/profile.jpeg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              I'm Mahasri A, a second year B.Tech student at Francis Xavier Engineering College with a CGPA of 9.05.
              I am a beginner Full Stack Developer with basic knowledge of HTML, CSS, C, Java, and Python.
              I have completed a one-week internship that helped me understand the basics of web development.
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium text-sm border border-blue-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;