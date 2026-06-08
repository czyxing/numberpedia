import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Home() {
  const [number, setNumber] = useState('')
  const router = useRouter()

  const handleSearch = (e) => {
    e.preventDefault()
    if (number && parseInt(number) >= 0) {
      router.push(`/number/${number}`)
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: '50px auto', textAlign: 'center' }}>
      <h1>📚 万物数字志</h1>
      <p>每一个自然数，都有一段故事</p>
      <form onSubmit={handleSearch}>
        <input
          type="number"
          min="0"
          step="1"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="输入一个自然数，比如 42"
          style={{ padding: 10, fontSize: 16, width: '70%' }}
        />
        <button type="submit" style={{ padding: 10, fontSize: 16, marginLeft: 10 }}>
          探索 →
        </button>
      </form>

      <div style={{ marginTop: 40, color: '#666' }}>
        <p>✨ 每一个数字都是独特的</p>
        <p>📝 你可以为任何数字写下它的故事，我审核后就会展示</p>
      </div>
    </div>
  )
}