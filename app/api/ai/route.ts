import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

function fallbackCoachText(payload: any): string {
  const goals = payload?.goal ? `Goal: ${payload.goal}` : 'Goal not provided.'
  const tasks = Array.isArray(payload?.tasks) ? payload.tasks : []
  const habits = Array.isArray(payload?.habits) ? payload.habits : []
  const moods = Array.isArray(payload?.moods) ? payload.moods : []

  const completed = tasks.filter((t: any) => t.done).length
  const total = tasks.length
  const avgMood = moods.length ? Math.round(moods.reduce((a: number, e: any) => a + (e.mood || 5), 0) / moods.length) : 5
  const avgEnergy = moods.length ? Math.round(moods.reduce((a: number, e: any) => a + (e.energy || 5), 0) / moods.length) : 5

  return [
    'AI key not set. Using heuristic coach.\n',
    goals,
    `Tasks done: ${completed}/${total}. Avg mood ${avgMood}/10, energy ${avgEnergy}/10.`,
    '',
    'Suggested plan:',
    '- Timebox top 3 tasks in 60?90m focus blocks.',
    '- Insert 5?10m movement and water between blocks.',
    avgEnergy < 6 ? '- Aim for earlier wind-down; protect 7?8h sleep.' : '- Energy looks good; keep consistent bedtime.',
    habits.length ? '- Keep habits tiny today; mark at least one as done.' : '- Add 1 tiny habit (e.g., 1 push-up, 1 minute tidy).',
    '',
    'Nutrition nudges:',
    '- Front-load protein (25?35g) and fiber at first meal.',
    '- Avoid large sugar hits during focus windows.',
    '',
    'Break structure:',
    '- 50/10 or 25/5 cycles; go outside if possible.',
  ].join('\n')
}

export async function POST(req: NextRequest) {
  const payload = await req.json().catch(() => ({}))
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) {
    return NextResponse.json({ text: fallbackCoachText(payload) })
  }

  try {
    const system = `You are an expert productivity and health coach. Create a realistic, kind, actionable plan for today using user's tasks, habits, and mood/energy logs. Output concise bullet points with timeboxing and recovery.`
    const user = JSON.stringify(payload)

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: user }
        ],
        temperature: 0.7,
      })
    })

    if (!res.ok) {
      const err = await res.text()
      return NextResponse.json({ text: `AI error: ${err}` }, { status: 200 })
    }

    const data = await res.json()
    const text = data?.choices?.[0]?.message?.content || 'No response'
    return NextResponse.json({ text })
  } catch (e: any) {
    return NextResponse.json({ text: `AI unavailable: ${String(e?.message || e)}` }, { status: 200 })
  }
}
