import { useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { Card } from '../../components/Card'
import { oralScenes, fitnessPlans, dailyQuote, meditationGuides, financeTips } from '../../data/seed'

export function MomPage() {
  const { activeMenu } = useAppStore()

  if (!activeMenu) return <MomHome />
  switch (activeMenu) {
    case 'oral-english': return <MomOralEnglish />
    case 'finance': return <MomFinance />
    case 'news': return <MomNews />
    case 'fitness': return <MomFitness />
    case 'meditation': return <MomMeditation />
    case 'inspiration': return <MomInspiration />
    case 'beauty': return <MomBeauty />
    default: return <MomHome />
  }
}

function MomHome() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* 每日金句 */}
      <Card accent>
        <div style={{ padding: 4 }}>
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 4 }}>⭐ 每日金句</div>
          <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.5, marginBottom: 4 }}>{dailyQuote.quote}</div>
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{dailyQuote.translation}</div>
          <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginTop: 4 }}>—— {dailyQuote.author}</div>
        </div>
      </Card>

      {/* 快捷入口宫格 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { icon: '🗣️', label: '英语口语', key: 'oral-english' },
          { icon: '💰', label: '理财知识', key: 'finance' },
          { icon: '📈', label: '财经新闻', key: 'news' },
          { icon: '💪', label: '增肌计划', key: 'fitness' },
          { icon: '🧘', label: '冥想空间', key: 'meditation' },
          { icon: '💄', label: '护肤日历', key: 'beauty' }
        ].map(item => (
          <QuickEntry key={item.key} menuKey={item.key} icon={item.icon} label={item.label} />
        ))}
      </div>

      {/* 健身推荐 */}
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>💪 推荐训练</h3>
        {fitnessPlans.slice(0, 2).map((plan, i) => (
          <Card key={i} onClick={() => useAppStore.getState().setActiveMenu('fitness')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 28 }}>{plan.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{plan.title}</div>
                <div style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
                  {plan.duration}分钟 · {plan.kcal}kcal · {plan.level}强度
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

function QuickEntry({ icon, label, menuKey }: { icon: string; label: string; menuKey: string }) {
  const { setActiveMenu } = useAppStore()
  return (
    <button onClick={() => setActiveMenu(menuKey)} style={{
      background: '#fff', borderRadius: 14, padding: '14px 8px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)'
    }}>
      <span style={{ fontSize: 28 }}>{icon}</span>
      <span style={{ fontSize: 11 }}>{label}</span>
    </button>
  )
}

function MomOralEnglish() {
  const [sceneIdx, setSceneIdx] = useState<number | null>(null)
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([])
  const [input, setInput] = useState('')

  if (sceneIdx !== null) {
    const scene = oralScenes[sceneIdx]
    function send() {
      if (!input.trim()) return
      setMessages(prev => [...prev, { role: 'user', content: input.trim() }])
      setInput('')
      setTimeout(() => {
        const replies = [
          "That's great! Could you tell me more?",
          "I understand. How can I help?",
          "Sounds good! What else would you like to practice?"
        ]
        setMessages(prev => [...prev, { role: 'assistant', content: replies[Math.floor(Math.random() * replies.length)] }])
      }, 800)
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100dvh - 190px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <button onClick={() => { setSceneIdx(null); setMessages([]) }} style={{ fontSize: 18 }}>←</button>
          <span style={{ fontSize: 22 }}>{scene.icon}</span>
          <span style={{ fontWeight: 600 }}>{scene.name}</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '80%', padding: '10px 14px', borderRadius: 16,
              background: m.role === 'user' ? 'var(--role-primary)' : '#fff',
              color: m.role === 'user' ? '#fff' : 'var(--color-text)',
              border: m.role === 'user' ? 'none' : '1px solid var(--color-border)',
              fontSize: 14
            }}>{m.content}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="用英文输入..." style={{
              flex: 1, padding: '10px 14px', borderRadius: 20, border: '1px solid var(--color-border)',
              background: '#fff', fontSize: 14
            }} />
          <button onClick={send} style={{ padding: '0 20px', borderRadius: 20, background: 'var(--role-primary)', color: '#fff', fontSize: 14 }}>
            发送
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>🗣️ 英语口语场景</h3>
      {oralScenes.map((scene, i) => (
        <Card key={scene.id} onClick={() => setSceneIdx(i)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>{scene.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{scene.name}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{scene.desc}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function MomFinance() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>💰 理财知识</h3>
      {financeTips.map((tip, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <span style={{ fontSize: 28 }}>{tip.icon}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{tip.title}</div>
              <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{tip.desc}</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function MomNews() {
  const news = [
    { title: '央行下调LPR利率，房贷月供将减少', source: '财经网', time: '2小时前' },
    { title: 'A股三大指数集体收涨，新能源板块领涨', source: '证券时报', time: '3小时前' },
    { title: '黄金价格突破2500美元/盎司创历史新高', source: '第一财经', time: '5小时前' }
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>📈 财经新闻</h3>
      {news.map((n, i) => (
        <Card key={i}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{n.title}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-text-secondary)' }}>
            <span>{n.source}</span><span>{n.time}</span>
          </div>
        </Card>
      ))}
    </div>
  )
}

function MomFitness() {
  const [log, setLog] = useState<Array<{ plan: string; done: boolean }>>([])
  function startPlan(title: string) {
    setLog(prev => [...prev, { plan: title, done: true }])
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>💪 增肌计划</h3>
      {fitnessPlans.map((plan, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>{plan.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{plan.title}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
                {plan.duration}分钟 · {plan.kcal}kcal · {plan.level}强度
              </div>
            </div>
            <button onClick={() => startPlan(plan.title)} style={{
              padding: '6px 16px', borderRadius: 16, fontSize: 12,
              background: 'var(--role-primary)', color: '#fff'
            }}>开始</button>
          </div>
        </Card>
      ))}
      {log.length > 0 && (
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>✅ 今日打卡</div>
          {log.map((l, i) => (
            <div key={i} style={{ fontSize: 13, color: 'var(--color-success)' }}>✓ {l.plan}</div>
          ))}
        </Card>
      )}
    </div>
  )
}

function MomMeditation() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>🧘 情绪/冥想空间</h3>
      {meditationGuides.map((m, i) => (
        <Card key={i} accent>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 32 }}>{m.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{m.title}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{m.desc}</div>
              <div style={{ fontSize: 11, color: 'var(--role-primary)', marginTop: 2 }}>⏱ {m.duration}分钟</div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function MomInspiration() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>✨ 好物/菜谱灵感</h3>
      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>🍝 宝宝版番茄肉酱意面</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>不加盐，用番茄天然调味，宝宝超爱吃</div>
      </Card>
      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>🧸 2-3岁益智玩具推荐</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>拼图、积木、磁力片，培养专注力与创造力</div>
      </Card>
      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>👗 职场妈妈通勤穿搭灵感</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>简约舒适，5分钟出门搭配方案</div>
      </Card>
    </div>
  )
}

function MomBeauty() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>💄 护肤日历</h3>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 8 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>💆‍♀️</div>
          <div style={{ fontWeight: 600, fontSize: 14 }}>今日护肤建议</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            夏季注意防晒+补水，每周2次面膜
          </div>
        </div>
      </Card>
      <Card>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>📅 本周护肤计划</div>
        {[
          { day: '周一', task: '深层清洁面膜', done: true },
          { day: '周三', task: '补水面膜', done: false },
          { day: '周五', task: '去角质', done: false },
          { day: '周日', task: '全套护理', done: false }
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13 }}>
            <span style={{ color: 'var(--color-text-secondary)' }}>{item.day}</span>
            <span>{item.task}</span>
            <span>{item.done ? '✅' : '⏳'}</span>
          </div>
        ))}
      </Card>
    </div>
  )
}
