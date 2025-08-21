import Image from "next/image"

const memories = [
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
  "/placeholder.svg?height=300&width=300",
]

export function MemoriesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">MEMORIES FROM SOD 2022</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Relive the powerful moments and transformative experiences from our previous School of Destiny conference.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {memories.map((image, index) => (
            <div key={index} className="relative overflow-hidden rounded-lg group cursor-pointer">
              <Image
                src={image || "/placeholder.svg"}
                alt={`SOD 2022 Memory ${index + 1}`}
                width={300}
                height={300}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
