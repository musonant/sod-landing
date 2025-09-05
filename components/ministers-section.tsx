import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const ministers = [
  {
    name: 'Pastor Olakunle Zakariya',
    title: 'President of the Glory Realms Ministries',
    image: '/placeholder.svg?height=300&width=250',
  },
  {
    name: 'Pastor Adesola Zakariya',
    title: 'Convener of Jesus Girls',
    image: '/placeholder.svg?height=300&width=250',
  },
  {
    name: 'Apostle Brandon Bailey',
    title: 'Leads Kingdom Impact International Network',
    image: '/placeholder.svg?height=300&width=250',
  },
  {
    name: 'Prophet Ayo Jeje',
    title: 'Host of Prophetic School',
    image: '/placeholder.svg?height=300&width=250',
  },
  {
    name: 'Prophet Joseph Akanya',
    title: 'Pastor',
    image: '/placeholder.svg?height=300&width=250',
  },
];

export function MinistersSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="h1-title mb-4">WHO IS MINISTERING</h2>
          <p className="max-w-lg mx-auto">
            Meet Our Lineup of Inspirational Ministers: Prepare for Profound
            Teachings and Deep Gospel Insights
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-8 justify-center">
          {ministers.map((pastor) => (
            <div key={pastor.name} className="flex flex-col items-center">
              <Image
                width={500}
                height={500}
                src={pastor.image}
                className="lg:max-w-[320px] h-[258px] object-cover rounded-[12px]"
                loading="lazy"
                alt={pastor.name}
              />
              <h2 className="text-xl font-anton text-center mt-[26px] tracking-wide">
                {pastor.name}
              </h2>
              <p className="text-base text-dark80 text-center">
                {pastor.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
