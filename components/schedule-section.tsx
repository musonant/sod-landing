'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useState } from 'react';

// This will be replaced with Payload CMS data
const scheduleData = [
  {
    day: 'Day 1 - Mon',
    date: 'December 15, 2025',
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
    date: 'December 16, 2025',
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
  {
    day: 'Day 1 - Mon',
    date: 'December 15, 2025',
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
    date: 'December 16, 2025',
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
  {
    day: 'Day 1 - Mon',
    date: 'December 15, 2025',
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
    date: 'December 16, 2025',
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
  {
    day: 'Day 1 - Mon',
    date: 'December 15, 2025',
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
    date: 'December 16, 2025',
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
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const selectedDay = scheduleData[selectedDayIndex];

  return (
    <section className="py-20 bg-[#F8F7F8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="h1-title mb-4">OUR SCHEDULE</h2>
          <p className="max-w-lg mx-auto">
            Explore the Event Agenda: Your Roadmap to an Unforgettable
            Conference Experience
          </p>
        </div>

        <div className="overflow-hidden pr-0">
          <div className="flex border border-[#30303014] rounded-lg w-fit mb-6 overflow-x-auto no-scrollbar scroll-smooth">
            {scheduleData?.length === 0
              ? null
              : scheduleData.map((day, index) => (
                  <button
                    onClick={() => setSelectedDayIndex(index)}
                    key={index}
                    className={cn(
                      'px-4 py-3 border-r border-r-[#30303014] text-center last:border-r-0 text-[#303030CC] shrink-0 transition-all duration-300',
                      selectedDayIndex === index &&
                        'group bg-[#860D09] text-white'
                    )}
                  >
                    <p className="font-clash-display font-bold text-lg break-keep">
                      {day.day}
                    </p>
                    <p className="text-sm">{day.date}</p>
                  </button>
                ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {selectedDay.sessions.map((session, sessionIndex) => (
            <Card
              key={sessionIndex}
              className="bg-white transition-colors border-none"
            >
              <CardContent className="">
                <div className="mb-6">
                  <h3 className="font-anton text-xl">{session.type}</h3>
                  <p className="text-gray-600">{session.time}</p>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-[#860D09] rounded-full flex items-center justify-center mr-4 shrink-0">
                    <span className="text-white font-bold text-sm">
                      {session.type === 'Morning Session' ? 'AM' : 'PM'}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">{session.speaker}</h3>
                    <p className="text-gray-600 text-sm">
                      {session.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
