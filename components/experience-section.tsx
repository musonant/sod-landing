import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const experiences = [
  {
    title: 'Pure Streams Worship',
    description:
      'Elevate your spirit through soul-stirring music and songs, and connect with the divine in an inspiring atmosphere of worship.',
    image: '/images/experience-worship.jpg',
  },
  {
    title: 'Teaching of the Word',
    description:
      'Deepen your understanding of the scriptures with sermons from respected pastors, fostering spiritual growth.',
    image: '/images/experience-word.jpg',
  },
  {
    title: 'Intensive Prayer Experience',
    description:
      "Join in the power of community prayer as we gather to seek God's face, strengthening our sense of divine unity.",
    image: '/images/experience-prayer.jpg',
  },
  {
    title: 'Spiritual Breakthrough and Freedom',
    description:
      'Discover a profound sense of liberation and renewal in deliverance sessions, where you can break free and embark on a journey of faith.',
    image: '/images/experience-breakthrough.jpg',
  },
];

export function ExperienceSection() {
  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="container-xl app-spacing-x">
        <div className="text-center mb-16">
          <h2 className="h1-title mb-4">WHAT YOU GET TO EXPERIENCE</h2>
          <p className="max-w-lg mx-auto">
            Immerse Yourself in a Journey of Spiritual Awakening and Rediscover
            the Essence of Faith
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          {experiences.map((experience, index) => (
            <Card
              key={index}
              className={cn(
                'md:col-span-5 h-[300px] relative border-none group text-white hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col justify-end',
                index === 0 || index === 3 ? 'md:col-span-7' : ''
              )}
            >
              <Image
                src={experience.image || '/placeholder.svg'}
                alt={experience.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute z-10 inset-0 bg-gradient-to-t bg-black/40 from-black/60 to-transparent"></div>

              <div className="z-20">
                <CardHeader>
                  <CardTitle className="text-xl font-anton tracking-wide font-normal mb-2">
                    {experience.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="leading-relaxed text-sm md:text-base opacity-85 max-w-[400px]">
                    {experience.description}
                  </p>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
