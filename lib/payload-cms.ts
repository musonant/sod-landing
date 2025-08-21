// Payload CMS integration utilities
// This would typically connect to your Payload CMS instance

export interface ScheduleDay {
  id: number
  day: string
  date: string
  day_order: number
  sessions: Session[]
}

export interface Session {
  id: number
  type: string
  time: string
  title: string
  speaker: string
  description: string
  session_order: number
}

export interface Testimonial {
  id: number
  name: string
  location: string
  content: string
  avatar_url?: string
  is_featured: boolean
  display_order: number
}

// Mock functions - replace with actual Payload CMS API calls
export async function getScheduleData(): Promise<ScheduleDay[]> {
  // This would fetch from your Payload CMS API
  // For now, returning mock data structure
  return [
    {
      id: 1,
      day: "Day 1 - Mon",
      date: "Dec 15",
      day_order: 1,
      sessions: [
        {
          id: 1,
          type: "Morning Session",
          time: "9:00 AM - 12:00 PM",
          title: "Opening Ceremony & Prophetic Activation",
          speaker: "Pastor Olumide Adebayo",
          description:
            "Join us for the grand opening of SOD 2025 with powerful prophetic activation and divine alignment.",
          session_order: 1,
        },
      ],
    },
  ]
}

export async function getTestimonials(featured_only = false): Promise<Testimonial[]> {
  // This would fetch from your Payload CMS API
  // For now, returning mock data structure
  return [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "Lagos, Nigeria",
      content:
        "SOD 2022 was life-changing! I received a prophetic word that completely transformed my understanding of my calling.",
      avatar_url: "/placeholder.svg?height=60&width=60",
      is_featured: true,
      display_order: 1,
    },
  ]
}
