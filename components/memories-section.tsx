import { cn } from '@/lib/utils';
import Image from 'next/image';

const memories = [
  {
    url: '/gallery-1.jpg',
    portrait: true,
  },
  {
    url: '/gallery-2.jpg',
    portrait: false,
  },
  {
    url: '/gallery-3.jpg',
    portrait: false,
  },
  {
    url: '/gallery-4.jpg',
    portrait: true,
  },
  {
    url: '/gallery-5.jpg',
    portrait: true,
  },
  {
    url: '/gallery-6.jpg',
    portrait: true,
  },
  {
    url: '/gallery-1.jpg',
    portrait: true,
  },
  {
    url: '/gallery-2.jpg',
    portrait: false,
  },
  {
    url: '/gallery-3.jpg',
    portrait: true,
  },
  {
    url: '/gallery-4.jpg',
    portrait: true,
  },
  {
    url: '/gallery-5.jpg',
    portrait: true,
  },
  {
    url: '/gallery-6.jpg',
    portrait: true,
  },
];

export function MemoriesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="h1-title mb-4">MEMORIES FROM SOD 2022</h2>
          <p className="max-w-lg">Sunday 2nd July 2023</p>
        </div>

        <div className="grid grid-cols-5 gap-1 auto-rows-[100px]">
          {memories.map((image, index) => (
            <Image
              key={index}
              src={`/images/${image.url}` || '/placeholder.svg'}
              alt={`SOD 2022 Memory ${index + 1}`}
              width={300}
              height={300}
              className={cn(
                'w-full h-full object-cover rounded-md col-span-1',
                {
                  'row-span-1': image.portrait,
                  'row-span-2': !image.portrait,
                }
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
