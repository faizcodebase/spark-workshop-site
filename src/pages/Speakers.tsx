import { Award, Globe, BookOpen } from 'lucide-react';

function Speakers() {
  const keynotespeakers = [
    {
      name: 'Prof. Satish V. Ukkusuri',
      title: 'Professor of Civil Engineering',
      affiliation: 'Purdue University, USA',
      expertise: 'Urban Systems & Resilience',
      bio: 'Prof. Ukkusuri is a leading expert in urban systems modeling, network science, and resilience engineering. His research focuses on developing data-driven methodologies for understanding and improving the resilience of urban infrastructure systems to climate change and natural disasters.',
      research: ['Complex Systems', 'Network Science', 'Urban Resilience', 'Data Analytics'],
    },
    {
      name: 'Dr. Michael Chen',
      title: 'Climate Policy Expert',
      affiliation: 'Stanford University, USA',
      expertise: 'Climate Change Adaptation',
      bio: 'Dr. Chen specializes in climate policy, adaptation strategies, and sustainable urban development. His work bridges the gap between climate science and policy implementation, helping cities worldwide develop effective adaptation strategies.',
      research: ['Climate Policy', 'Urban Adaptation', 'Sustainability', 'Policy Implementation'],
    },
  ];

  const invitedSpeakers = [
    {
      name: 'Dr. Rajesh Kumar',
      title: 'Senior Researcher',
      affiliation: 'IIT Roorkee, India',
      expertise: 'Climate Risk Assessment',
      bio: 'Dr. Kumar has extensive experience in climate risk modeling and vulnerability assessment. His research employs advanced statistical methods and machine learning to predict climate-related risks in infrastructure systems.',
      research: ['Risk Assessment', 'Climate Modeling', 'Statistical Analysis', 'Infrastructure Safety'],
    },
    {
      name: 'Dr. Priya Sharma',
      title: 'Associate Professor',
      affiliation: 'IIT Delhi, India',
      expertise: 'Sustainable Infrastructure',
      bio: 'Dr. Sharma focuses on sustainable infrastructure design and green building technologies. Her work emphasizes lifecycle assessment and sustainable materials in construction.',
      research: ['Green Infrastructure', 'Sustainable Design', 'Lifecycle Assessment', 'Building Materials'],
    },
    {
      name: 'Dr. James Wilson',
      title: 'Research Scientist',
      affiliation: 'MIT, USA',
      expertise: 'Smart Cities',
      bio: 'Dr. Wilson leads research on smart city technologies and IoT applications in urban management. His work focuses on integrating sensor networks with urban planning for improved resilience.',
      research: ['IoT', 'Smart Cities', 'Urban Computing', 'Sensor Networks'],
    },
    {
      name: 'Dr. Anita Desai',
      title: 'Professor',
      affiliation: 'IISc Bangalore, India',
      expertise: 'Disaster Management',
      bio: 'Dr. Desai is an expert in disaster management and emergency response systems. Her research involves developing early warning systems and community-based disaster preparedness programs.',
      research: ['Disaster Management', 'Early Warning Systems', 'Emergency Response', 'Community Resilience'],
    },
    {
      name: 'Dr. Robert Martinez',
      title: 'Senior Consultant',
      affiliation: 'World Bank',
      expertise: 'Resilient Infrastructure Financing',
      bio: 'Dr. Martinez specializes in infrastructure financing and public-private partnerships for climate-resilient projects. He advises governments on sustainable infrastructure investment strategies.',
      research: ['Infrastructure Finance', 'PPP Models', 'Investment Strategy', 'Economic Analysis'],
    },
    {
      name: 'Dr. Sunita Patel',
      title: 'Director',
      affiliation: 'National Institute of Urban Affairs, India',
      expertise: 'Urban Planning',
      bio: 'Dr. Patel leads research on sustainable urban planning and climate-responsive urban design. Her work focuses on integrating climate considerations into urban development policies.',
      research: ['Urban Planning', 'Policy Development', 'Sustainable Cities', 'Urban Design'],
    },
  ];

  const SpeakerCard = ({ speaker, isKeynote = false }: { speaker: typeof keynotespeakers[0]; isKeynote?: boolean }) => (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow ${isKeynote ? 'border-4 border-blue-900' : 'border-2 border-gray-200'}`}>
      {isKeynote && (
        <div className="bg-blue-900 text-white text-center py-2 font-bold text-sm">
          KEYNOTE SPEAKER
        </div>
      )}
      <div className="h-56 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center relative">
        <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center text-blue-900 text-5xl font-bold">
          {speaker.name.split(' ').map(n => n[0]).join('')}
        </div>
        {isKeynote && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 rounded-full p-2">
            <Award size={24} />
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="font-bold text-2xl text-gray-900 mb-2">{speaker.name}</h3>
        <p className="text-blue-900 font-semibold mb-1">{speaker.title}</p>
        <div className="flex items-center text-gray-600 mb-4">
          <Globe size={16} className="mr-2" />
          <p className="text-sm">{speaker.affiliation}</p>
        </div>

        <div className="bg-blue-50 rounded-lg p-3 mb-4">
          <p className="text-sm font-medium text-blue-900">Expertise</p>
          <p className="text-gray-700">{speaker.expertise}</p>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed mb-4">{speaker.bio}</p>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex items-center mb-2">
            <BookOpen size={16} className="mr-2 text-blue-900" />
            <p className="text-sm font-medium text-gray-900">Research Areas</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {speaker.research.map((area, idx) => (
              <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Award className="mx-auto mb-4" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Distinguished Speakers</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Learn from world-renowned experts in climate change, resilient infrastructure, and sustainable development
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Keynote Speakers</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Featuring internationally acclaimed researchers and thought leaders
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {keynotespeakers.map((speaker, index) => (
              <SpeakerCard key={index} speaker={speaker} isKeynote={true} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Invited Speakers & Panelists</h2>
            <div className="w-24 h-1 bg-blue-900 mx-auto mb-4"></div>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Distinguished experts from leading institutions and organizations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {invitedSpeakers.map((speaker, index) => (
              <SpeakerCard key={index} speaker={speaker} isKeynote={false} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">More Speakers to be Announced</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            We are finalizing additional speakers from leading institutions worldwide.
            Stay tuned for updates on our speaker lineup.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Subscribe for Updates
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Speakers;
