import Planner from '@/components/Planner'
import Pomodoro from '@/components/Pomodoro'
import Habits from '@/components/Habits'
import MoodLog from '@/components/MoodLog'
import AICoach from '@/components/AICoach'

export default function Page() {
  return (
    <main className="grid gap-6 md:grid-cols-2">
      <section className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Today Planner</h2>
        <Planner />
      </section>
      <section className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Focus Timer</h2>
        <Pomodoro />
      </section>
      <section className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Habit Tracker</h2>
        <Habits />
      </section>
      <section className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Mood & Energy</h2>
        <MoodLog />
      </section>
      <section className="card p-5 md:col-span-2">
        <h2 className="text-xl font-semibold mb-3">AI Coach</h2>
        <AICoach />
      </section>
    </main>
  )
}
