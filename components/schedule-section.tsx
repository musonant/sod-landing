import { Card, CardContent } from '@/components/ui/card';

// This will be replaced with Payload CMS data
const scheduleData = [
  {
    day: 'Day 1 - Mon',
    date: 'Dec 15',
    sessions: [
      {
        type: 'Morning Session',
        time: '9:00 AM - 12:00 PM',
        title: 'Opening Ceremony & Prophetic Activation',
        speaker: 'Pastor Olumide Adebayo',
        description:
          'Join us for the grand opening of SOD 2025 with powerful prophetic activation and divine alignment.',
      },
      {
        type: 'Evening Session',
        time: '6:00 PM - 9:00 PM',
        title: 'The Call to Destiny',
        speaker: 'Prophet Joseph Akanya',
        description:
          'Discover your divine calling and learn how to step into your God-ordained destiny with confidence.',
      },
    ],
  },
  {
    day: 'Day 2 - Tue',
    date: 'Dec 16',
    sessions: [
      {
        type: 'Morning Session',
        time: '9:00 AM - 12:00 PM',
        title: 'Breaking Generational Limitations',
        speaker: 'Apostle Brandon Bailey',
        description:
          'Learn how to break free from generational curses and step into generational blessings.',
      },
      {
        type: 'Evening Session',
        time: '6:00 PM - 9:00 PM',
        title: 'Prophetic Worship & Impartation',
        speaker: 'Pastor Adunola Adebayo',
        description:
          'Experience powerful worship and receive prophetic impartations for your spiritual journey.',
      },
    ],
  },
];

export function ScheduleSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            OUR SCHEDULE
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A comprehensive program designed to maximize your spiritual growth
            and transformation throughout the week.
          </p>
        </div>

        <div className="space-y-12">
          {scheduleData.map((day, dayIndex) => (
            <div key={dayIndex}>
              <div className="flex items-center justify-center mb-8">
                <div className="bg-[#860D09] text-white px-6 py-3 rounded-lg">
                  <span className="font-bold text-lg">{day.day}</span>
                  <span className="ml-2 text-yellow-400">{day.date}</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {day.sessions.map((session, sessionIndex) => (
                  <Card
                    key={sessionIndex}
                    className="border-2 border-gray-200 hover:border-red-300 transition-colors"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-[#860D09] rounded-full flex items-center justify-center mr-4">
                          <span className="text-white font-bold text-sm">
                            {session.type === 'Morning Session' ? 'AM' : 'PM'}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">
                            {session.type}
                          </h3>
                          <p className="text-gray-600">{session.time}</p>
                        </div>
                      </div>

                      <h4 className="font-bold text-xl text-gray-900 mb-2">
                        {session.title}
                      </h4>
                      <p className="text-red-900 font-semibold mb-3">
                        Speaker: {session.speaker}
                      </p>
                      <p className="text-gray-700 leading-relaxed">
                        {session.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
