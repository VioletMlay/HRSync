import Image from 'next/image'

const CLIENTS = [
  { name: 'Aparajitha', logo: '/images/aparajitha.png' },
  { name: 'Daikin', logo: '/images/daikin.svg' },
  { name: 'Meesho', logo: '/images/meesho.svg' },
  { name: 'SpiceJet', logo: '/images/spicejet.svg' },
  { name: 'Zomato', logo: '/images/zomato.png' },
]

export default function Clients() {
  return (
    <section id="clients" className="py-16 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
        {CLIENTS.map((client) => (
          <div key={client.name} className="flex items-center justify-center bg-white/5 rounded-lg p-4 h-20">
            <Image
              src={client.logo}
              alt={`${client.name} logo`}
              width={120}
              height={40}
              className="max-h-12 w-auto object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  )
}