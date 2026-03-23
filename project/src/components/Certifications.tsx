import excelCert from '../assests/certification/excel.jpeg';
import memoryCert from '../assests/certification/memory.jpeg';
import mongoCert from '../assests/certification/mongodb.jpeg';
import nptelCert from '../assests/certification/nptel.jpeg';
import webCert from '../assests/certification/web.jpeg';

const Certifications = () => {
  const certifications = [
    {
      title: 'Data Analytics using Excel',
      issuer: 'Professional Certification',
      image: excelCert,
    },
    {
      title: 'Word Memory Challenge',
      issuer: 'Cognitive Skills Certification',
      image: memoryCert,
    },
    {
      title: 'Responsive Web Page From Concept to Complete Site',
      issuer: 'Web Development Certification',
      image: webCert,
    },
    {
      title: 'MongoDB',
      issuer: 'Database Certification',
      image: mongoCert,
    },
    {
      title: 'NPTEL – The Joy of Computing using Python',
      issuer: 'NPTEL Certification',
      image: nptelCert,
    },
  ];

  return (
    <section
      id="certifications"
      className="py-20 px-4 bg-gradient-to-br from-blue-50 to-cyan-50"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100"
            >
              <div className="w-full aspect-[16/9] bg-gradient-to-r from-blue-500 to-cyan-500 overflow-hidden flex items-center justify-center">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain p-4"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 min-h-[3.5rem]">
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {cert.issuer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;