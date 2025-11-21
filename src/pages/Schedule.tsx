import { Calendar, Clock, MapPin } from 'lucide-react';

function Schedule() {
  const day1Schedule = [
    {
      time: '08:30 – 09:00 AM',
      event: 'Registration & Breakfast',
      type: 'registration',
      venue: 'Main Lobby',
    },
    {
      time: '09:00 – 09:15 AM',
      event: 'Opening Ceremony & Welcome Address',
      type: 'keynote',
      venue: 'Main Auditorium',
      speaker: 'Director, IIT Roorkee',
    },
    {
      time: '09:15 – 11:15 AM',
      event: 'Session 1: Keynote Address – Data-Driven Approaches to Climate Resilience',
      type: 'keynote',
      venue: 'Main Auditorium',
      speaker: 'Prof. Satish V. Ukkusuri, Purdue University',
    },
    {
      time: '11:15 – 11:45 AM',
      event: 'Tea Break & Interaction',
      type: 'break',
      venue: 'Refreshment Area',
    },
    {
      time: '11:45 AM – 01:45 PM',
      event: 'Session 2: Technical Session',
      type: 'technical',
      venue: 'Conference Hall A',
      speaker: 'Prof. XYZ',
      topics: [
        'Topic 1',
        'Topic 2',
        'Topic 3',
      ],
    },
    {
      time: '01:45 – 03:15 PM',
      event: 'Lunch Break',
      type: 'break',
      venue: 'Dining Hall',
    },
    {
      time: '03:15 – 05:15 PM',
      event: 'Session 3: Technical Session',
      type: 'technical',
      venue: 'Conference Hall A',
      topics: ['Topic 1', 'Topic 2', 'Topic 3'],
    },
    {
      time: '05:30 – 06:15 PM',
      event: 'Panel Discussion',
      type: 'panel',
      venue: 'Main Auditorium',
      speaker: 'Topic: (To be Updated)',
    },
  ];


  const day2Schedule = [
    {
      time: '09:00 – 11:00 AM',
      event: 'Research Presentations',
      type: 'technical',
      venue: 'Conference Hall B',
    },
    {
      time: '11:00 – 11:30 AM',
      event: 'Tea Break',
      type: 'break',
      venue: 'Refreshment Area',
    },
    {
      time: '11:30 AM – 01:00 PM',
      event: 'Poster Presentations',
      type: 'poster',
      venue: 'Exhibition Hall',
    },
    {
      time: '01:00 – 02:00 PM',
      event: 'Lunch Break',
      type: 'break',
      venue: 'Dining Hall',
    },
    {
      time: '02:00 – 03:00 PM',
      event: 'Parallel Sessions / Interactions',
      type: 'technical',
      venue: 'Conference Hall B',
    },
    {
      time: '12:30 – 12:45 PM', // You said you will set time later — included for now
      event: 'Closing Ceremony & Vote of Thanks',
      type: 'keynote',
      venue: 'Main Auditorium',
    },
  ];


  const getEventStyle = (type: string) => {
    switch (type) {
      case 'keynote':
        // return 'bg-blue-900 text-white border-blue-900';

        return 'bg-indigo-500 text-white border-indigo-700';

      case 'technical':
        return 'bg-green-50 text-green-900 border-green-200';
      case 'panel':
        return 'bg-purple-50 text-purple-900 border-purple-200';
      case 'workshop':
        return 'bg-orange-50 text-orange-900 border-orange-200';
      case 'poster':
        return 'bg-pink-50 text-pink-900 border-pink-200';
      case 'break':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'registration':
        return 'bg-yellow-50 text-yellow-900 border-yellow-200';
      default:
        return 'bg-white text-gray-900 border-gray-200';
    }
  };

  const ScheduleItem = ({ item }: { item: typeof day1Schedule[0] }) => (
    <div className={`border-2 rounded-lg p-6 hover:shadow-lg transition-shadow ${getEventStyle(item.type)}`}>
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
        <div className="flex items-center mb-2 md:mb-0">
          <Clock size={20} className="mr-2" />
          <span className="font-bold text-lg">{item.time}</span>
        </div>
        <div className="flex items-center text-sm">
          <MapPin size={16} className="mr-1" />
          <span>{item.venue}</span>
        </div>
      </div>

      <h3 className="text-xl font-bold mb-2">{item.event}</h3>

      {item.speaker && (
        <p className="text-sm italic mb-2">{item.speaker}</p>
      )}

      {item.topics && (
        <ul className="text-sm space-y-1 mt-3">
          {item.topics.map((topic, idx) => (
            <li key={idx} className="flex items-start">
              <span className="mr-2">•</span>
              <span>{topic}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Calendar className="mx-auto mb-4" size={48} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Program Schedule</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Two days of engaging keynotes, technical sessions, and interactive workshops
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-indigo-500 text-white p-4 rounded-lg text-center">
              <p className="text-sm font-medium mb-1">Keynote</p>
            </div>
            <div className="bg-green-50 text-green-900 border-2 border-green-200 p-4 rounded-lg text-center">
              <p className="text-sm font-medium mb-1">Technical Session</p>
            </div>
            <div className="bg-purple-50 text-purple-900 border-2 border-purple-200 p-4 rounded-lg text-center">
              <p className="text-sm font-medium mb-1">Panel Discussion</p>
            </div>
            <div className="bg-orange-50 text-orange-900 border-2 border-orange-200 p-4 rounded-lg text-center">
              <p className="text-sm font-medium mb-1">Workshop</p>
            </div>
          </div>

          <div className="mb-16">
            <div className="bg-blue-900 text-white p-6 rounded-t-xl">
              <h2 className="text-3xl font-bold flex items-center">
                <Calendar className="mr-3" size={32} />
                Day 1 - February 2, 2026
              </h2>
            </div>
            <div className="bg-white p-6 rounded-b-xl shadow-lg">
              <div className="space-y-4">
                {day1Schedule.map((item, index) => (
                  <ScheduleItem key={index} item={item} />
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-blue-900 text-white p-6 rounded-t-xl">
              <h2 className="text-3xl font-bold flex items-center">
                <Calendar className="mr-3" size={32} />
                Day 2 - February 3, 2026
              </h2>
            </div>
            <div className="bg-white p-6 rounded-b-xl shadow-lg">
              <div className="space-y-4">
                {day2Schedule.map((item, index) => (
                  <ScheduleItem key={index} item={item} />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 border-l-4 border-blue-900 p-6 rounded-r-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-3">Important Notes</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• All timings are in Indian Standard Time (IST)</li>
              <li>• Schedule is subject to minor changes</li>
              <li>• Registered participants will receive detailed abstracts of all sessions</li>
              <li>• Certificate distribution will be done at the end of Day 2</li>
              <li>• Poster presenters should set up displays by 17:30 on Day 1</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Schedule;
