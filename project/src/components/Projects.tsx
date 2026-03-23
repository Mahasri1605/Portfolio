import { Code2, Activity, Camera } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Event Management Webpage',
      tech: 'HTML, CSS',
      description: 'Developed a responsive event management webpage that allows users to browse and register for various events. The interface features a clean design with event cards, registration forms, and an intuitive navigation system.',
      icon: Code2,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'IoT Based Patient Monitoring System',
      tech: 'HTML, CSS, JS, External JS',
      description: 'Created an IoT-based patient monitoring system that displays real-time health data including heart rate, temperature, and oxygen levels. The system features a dashboard with data visualization and alert notifications for critical conditions.',
      icon: Activity,
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Photo Booth App',
      tech: 'HTML, CSS',
      description: 'Built an interactive photo booth web application that allows users to capture photos with various filters and effects. Features include live camera preview, filter selection, and the ability to download captured images.',
      icon: Camera,
      color: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-cyan-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
              >
                <div className={`bg-gradient-to-r ${project.color} p-6 flex justify-center`}>
                  <Icon size={64} className="text-white" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-blue-600 font-semibold mb-3">
                    {project.tech}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
