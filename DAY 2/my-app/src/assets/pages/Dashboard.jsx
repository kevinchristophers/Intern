import { useState } from 'react'
import Navbar from '../components/navbar'
import Sidebar from '../components/sidebar'
import TaskCard from '../components/taskcard'

const stats = [
  { title: 'Total Users', value: '1,240', subtitle: '+12% from last month' },
]

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState('Dashboard')

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar activeItem={activeNav} onSelect={setActiveNav} />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6 space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">{activeNav}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat) => (
              <TaskCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                subtitle={stat.subtitle}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
