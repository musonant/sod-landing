import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Lagos, Nigeria',
    content:
      "SOD 2022 was life-changing! I received a prophetic word that completely transformed my understanding of my calling. The atmosphere was electric with God's presence.",
    avatar: '/placeholder.svg?height=60&width=60',
  },
  {
    name: 'Michael Chen',
    location: 'London, UK',
    content:
      'The teachings were so profound and practical. I left SOD with a clear vision for my ministry and the tools to make it happen. Truly a divine encounter!',
    avatar: '/placeholder.svg?height=60&width=60',
  },
  {
    name: 'Grace Okafor',
    location: 'Abuja, Nigeria',
    content:
      "I've attended many conferences, but SOD stands out. The prophetic accuracy and the genuine love of the ministers created an environment where miracles happened daily.",
    avatar: '/placeholder.svg?height=60&width=60',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-primary text-white">
      <div className="container-xl app-spacing-x">
        <div className="text-center mb-16">
          <p className="max-w-lg mx-auto mb-3">Our Testimonies</p>
          <h2 className="h1-title mb-4 text-white!">
            WHAT PEOPLE SAY ABOUT SOD
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-white transition-colors duration-300 py-0"
            >
              <CardContent className="p-6 flex flex-col justify-between h-full gap-6">
                <div>
                  <svg
                    width="22"
                    height="16"
                    viewBox="0 0 22 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.272 16.008H0.728V11.544H3.08C4.04 11.544 4.52 11.256 4.52 10.056V9.24H0.44V0.839999H9.704V10.008C9.704 14.04 7.352 16.008 3.272 16.008ZM15.4126 16.008H12.8686V11.544H15.2206C16.1806 11.544 16.6606 11.256 16.6606 10.056V9.24H12.5806V0.839999H21.8446V10.008C21.8446 14.04 19.4926 16.008 15.4126 16.008Z"
                      fill="#303030"
                    />
                  </svg>
                </div>

                <p className="leading-relaxed text-[#303030]">
                  {testimonial.content}
                </p>

                <div className="flex items-center">
                  <Avatar className="mr-4">
                    <AvatarImage
                      src={testimonial.avatar || '/placeholder.svg'}
                      alt={testimonial.name}
                    />
                    <AvatarFallback className="bg-yellow-500 text-red-900">
                      {testimonial.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h4 className="font-medium">{testimonial.name}</h4>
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
