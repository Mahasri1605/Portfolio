import { Award } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
          Achievements
        </h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-xl p-8 border border-blue-100">
            <div className="flex items-start gap-6">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-4 flex-shrink-0">
                <Award size={40} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    2025
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Engineers Day Project Expo Participation
                </h3>
                <p className="text-lg text-gray-700">
                  IoT Based Patient Monitoring System
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
