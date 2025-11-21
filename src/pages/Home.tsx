import { Calendar, MapPin, Users, Award, FileText, Download } from 'lucide-react';

import certificateImg from '../assets/Certificate_Spark.png';
import indrajitImg from '../assets/indrajit.png';
import satishImg from '../assets/satish.png';


interface HomeProps {
  onNavigate: (page: string) => void;
}

function Home({ onNavigate }: HomeProps) {
  const speakers = [
    {
      name: 'Prof. Satish V. Ukkusuri',
      title: 'Professor of Civil Engineering',
      affiliation: 'Purdue University, USA',
      expertise: 'Urban Systems & Resilience',
    },
    {
      name: 'Dr. Rajesh Kumar',
      title: 'Senior Researcher',
      affiliation: 'IIT Roorkee',
      expertise: 'Climate Risk Assessment',
    },
    {
      name: 'Dr. Priya Sharma',
      title: 'Associate Professor',
      affiliation: 'IIT Delhi',
      expertise: 'Sustainable Infrastructure',
    },
    {
      name: 'Dr. Michael Chen',
      title: 'Climate Policy Expert',
      affiliation: 'Stanford University',
      expertise: 'Climate Change Adaptation',
    },
  ];

  return (
    <div>
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block bg-blue-700 bg-opacity-50 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              SPARC Program Workshop
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Data-Driven Climate Change and Resilient Infrastructure
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              An International SPARC Workshop on Sustainable Development and Urban Resilience
              in collaboration with Purdue University, USA
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-10 text-lg">
              <div className="flex items-center">
                <Calendar className="mr-2" size={24} />
                <span>February 2-3, 2026</span>
              </div>
              <div className="flex items-center">
                <MapPin className="mr-2" size={24} />
                <span>IIT Roorkee, India</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate('registration')}
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
              >
                Register Now
              </button>
              <button
                onClick={() => onNavigate('abstracts')}
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 transition-all transform hover:scale-105 shadow-lg"
              >
                Submit Abstract
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all transform hover:scale-105">
                <Download className="inline mr-2" size={20} />
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-blue-900" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Speakers</h3>
              <p className="text-gray-600">
                Learn from leading researchers and practitioners in climate resilience and sustainable infrastructure from around the world.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="text-blue-900" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Research Presentations</h3>
              <p className="text-gray-600">
                Present your research through oral and poster sessions, engage with peers, and receive valuable feedback.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-blue-900" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">SPARC Program</h3>
              <p className="text-gray-600">
                Part of the Scheme for Promotion of Academic and Research Collaboration, fostering international partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates & Recognition Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <Award className="text-blue-900" size={32} />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Certificates & Recognition
                </h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                To acknowledge your participation and contribution, the workshop will
                offer certificates and recognition to participants and presenters.
              </p>
              <ul className="space-y-2 text-gray-700 text-lg leading-relaxed">
                <li>• <span className="font-semibold">Participation Certificate</span> for all registered attendees who attend the workshop.</li>
                <li>• <span className="font-semibold">Presentation Certificate</span> for authors presenting accepted abstracts (oral/poster).</li>
                <li>• <span className="font-semibold">Best Paper / Best Poster Awards</span> to selected outstanding contributions.</li>
                <li>• Certificates will be issued under the banner of <span className="font-semibold">IIT Roorkee</span> in collaboration with <span className="font-semibold">Purdue University, USA</span> under the SPARC program.</li>
              </ul>
            </div>

            <div className="flex justify-center">
              <img
                src={certificateImg}
                alt="Workshop Certificate"
                className="rounded-xl shadow-lg border border-gray-200 w-full max-w-lg"
              />
            </div>

          </div>
        </div>
      </section>


      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About the Workshop</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                This international workshop brings together researchers, academicians, industry professionals,
                urban planners, and policymakers to address critical challenges in climate change and infrastructure resilience.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Through keynote lectures, technical sessions, and interactive discussions, participants will explore
                data-driven approaches to climate risk assessment, resilient infrastructure design, and sustainable urban development.
              </p>
              <div className="bg-blue-50 border-l-4 border-blue-900 p-6 rounded-r-lg">
                <h4 className="font-bold text-gray-900 mb-2">Key Themes</h4>
                <ul className="space-y-2 text-gray-700">
                  <li>• Data-driven climate risk assessment</li>
                  <li>• Resilient infrastructure planning and design</li>
                  <li>• Urban resilience and policy frameworks</li>
                  <li>• Disaster mitigation and emergency preparedness</li>
                  <li>• Sustainable transport and smart cities</li>
                  <li>• Flooding and hydrological risk management</li>
                  <li>• Big data analytics for climate and infrastructure</li>
                  <li>• Climate policy, governance, and decision support</li>
                  <li>• Modeling, simulation, and digital twins</li>
                  <li>• Landslide and geohazard risk assessment</li>
                  <li>• Cyclone and extreme weather impact modeling</li>
                  <li>• Heatwave analysis and adaptation strategies</li>
                </ul>
              </div>


            </div>

            <div className="space-y-6">

              {/* Organized By Section */}
              <div className="bg-gradient-to-br from-blue-900 to-blue-700 text-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-6">Organized By</h3>

                {/* Coordinator Block */}
                <div className="flex items-center space-x-6 mb-6">
                  <div className="w-32 h-40 rounded-xl overflow-hidden shadow-lg border-4 border-white bg-gray-600">
                    <img
                      src={indrajitImg}
                      alt="Prof. Indrajit Ghosh"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Prof. Indrajit Ghosh</h4>
                    <p className="text-blue-100 text-lg">Coordinator, Workshop</p>
                    <p className="text-blue-200">Department of Civil Engineering, IIT Roorkee</p>
                  </div>
                </div>


                <p className="text-lg mb-1">Department of Civil Engineering</p>
                <p className="text-blue-100 text-lg">Indian Institute of Technology Roorkee</p>
              </div>

              {/* Collaboration Section */}
              <div className="bg-gradient-to-br from-blue-700 to-blue-600 text-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold mb-6">In Collaboration With</h3>

                {/* Collaborator Block */}
                <div className="flex items-center space-x-6 mb-6">
                  <div className="w-32 h-40 rounded-xl overflow-hidden shadow-lg border-4 border-white bg-blue-800/20">
                    <img
                      src={satishImg}
                      alt="Prof. Satish V. Ukkusuri"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Prof. Satish V. Ukkusuri</h4>
                    <p className="text-blue-100 text-lg">Purdue University, USA</p>
                    <p className="text-blue-200">Expert: Urban Systems & Resilience</p>
                  </div>
                </div>


              </div>

            </div>

          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Speakers</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Distinguished experts from leading institutions worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {speakers.map((speaker, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-blue-900 text-4xl font-bold">
                    {speaker.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{speaker.name}</h3>
                  <p className="text-sm text-blue-900 font-medium mb-2">{speaker.title}</p>
                  <p className="text-sm text-gray-600 mb-3">{speaker.affiliation}</p>
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500 uppercase font-medium">Expertise</p>
                    <p className="text-sm text-gray-700">{speaker.expertise}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('speakers')}
              className="bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              View All Speakers
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About IIT Roorkee</h2>
              <div className="w-24 h-1 bg-blue-900 mb-6"></div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                The Indian Institute of Technology Roorkee, formerly the University of Roorkee, is one of the oldest
                technical institutions in Asia. Established in 1847, IIT Roorkee has been a pioneer in engineering education
                and research in India.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                The Department of Civil Engineering at IIT Roorkee is renowned for its excellence in teaching and research,
                with state-of-the-art facilities and a strong focus on sustainable infrastructure and climate resilience.
              </p>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About SPARC</h2>
              <div className="w-24 h-1 bg-blue-900 mb-6"></div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                SPARC (Scheme for Promotion of Academic and Research Collaboration) is a flagship program by the
                Ministry of Education, Government of India, aimed at improving the research ecosystem of Indian higher
                educational institutions.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                The program facilitates academic and research collaborations between Indian institutions and the best
                institutions in the world to foster world-class research in Indian universities and colleges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Us in Shaping a Resilient Future</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Be part of this transformative workshop addressing critical challenges in climate change and infrastructure resilience
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate('registration')}
              className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Register Today
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all transform hover:scale-105"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
