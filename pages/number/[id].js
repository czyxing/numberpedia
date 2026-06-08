import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../../lib/supabase'

export default function NumberPage() {
  const router = useRouter()
  const { id } = router.query
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [newContent, setNewContent] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [submitStatus, setSubmitStatus] = useState('')

  useEffect(() => {
    if (!id) return

    const fetchNumber = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('numbers')
        .select('*')
        .eq('id', parseInt(id))
        .eq('status', 'approved')
        .single()

      if (data) {
        setData(data)
      } else {
        setData(null)
      }
      setLoading(false)
    }

    fetchNumber()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitStatus('提交中...')

    // 检查是否已有 pending 或 approved 的记录
    const { data: existing } = await supabase
      .from('numbers')
      .select('id')
      .eq('id', parseInt(id))
      .single()

    if (existing) {
      setSubmitStatus('这个数字已经有人提交过内容了，等待审核中')
      return
    }

    const { error } = await supabase
      .from('numbers')
      .insert([
        {
          id: parseInt(id),
          content: newContent,
          status: 'pending',
          author_name: authorName || '匿名贡献者'
        }
      ])

    if (error) {
      setSubmitStatus('提交失败：' + error.message)
    } else {
      setSubmitStatus('✅ 提交成功！审核通过后会展示在这里')
      setEditMode(false)
      setNewContent('')
      setAuthorName('')
    }
  }

  if (loading) return <div style={{ textAlign: 'center', marginTop: 50 }}>加载中...</div>

  // 已审核通过的内容
  if (data) {
    return (
      <div style={{ maxWidth: 700, margin: '50px auto', padding: 20 }}>
        <h1>🔢 数字 {id}</h1>
        <div style={{ fontSize: 48, margin: '20px 0', color: '#2c3e50' }}>{id}</div>
        <div style={{ background: '#f5f5f5', padding: 20, borderRadius: 10 }}>
          <p>{data.content}</p>
          {data.author_name && <p style={{ color: '#888', marginTop: 20 }}>—— {data.author_name}</p>}
        </div>
        <button onClick={() => router.push('/')} style={{ marginTop: 30, padding: 10 }}>
          ← 搜索另一个数字
        </button>
      </div>
    )
  }

  // 没有内容：显示编辑表单
  return (
    <div style={{ maxWidth: 700, margin: '50px auto', padding: 20 }}>
      <h1>🔢 数字 {id}</h1>
      <div style={{ background: '#fff3e0', padding: 20, borderRadius: 10, margin: '20px 0' }}>
        <p>✨ 还没有人介绍过 {id}</p>
        <p>📖 你愿意成为第一个为这个数字写下故事的人吗？</p>
      </div>

      {!editMode ? (
        <button onClick={() => setEditMode(true)} style={{ padding: 10, fontSize: 16 }}>
          ✍️ 为这个数字写介绍
        </button>
      ) : (
        <form onSubmit={handleSubmit}>
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            rows={8}
            placeholder="写下这个数字的独特之处…
例如：数学性质、文化含义、科学意义、或者你与它的故事……"
            style={{ width: '100%', padding: 10, fontSize: 14 }}
            required
          />
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="你的名字（可选）"
            style={{ width: '100%', padding: 10, marginTop: 10 }}
          />
          <div style={{ marginTop: 10 }}>
            <button type="submit" style={{ padding: '8px 20px' }}>提交审核</button>
            <button type="button" onClick={() => setEditMode(false)} style={{ marginLeft: 10 }}>
              取消
            </button>
          </div>
          {submitStatus && <p style={{ marginTop: 10 }}>{submitStatus}</p>}
        </form>
      )}

      <button onClick={() => router.push('/')} style={{ marginTop: 30, display: 'block' }}>
        ← 搜索另一个数字
      </button>
    </div>
  )
}