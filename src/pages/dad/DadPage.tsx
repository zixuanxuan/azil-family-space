import { useState } from 'react'
import { useAppStore } from '../../store/useAppStore'
import { Card } from '../../components/Card'
import { dadNews, familyTasks } from '../../data/seed'

export function DadPage() {
  const { activeMenu } = useAppStore()

  if (!activeMenu) return <DadHome />
  switch (activeMenu) {
    case 'news': return <DadNews />
    case 'weather': return <DadWeather />
    case 'tasks': return <DadTasks />
    case 'tech': return <DadTech />
    case 'health': return <DadHealth />
    default: return <DadHome />
  }
}

function DadHome() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Card accent>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 4 }}>👨 早上好</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>今天有 2 项家庭任务待处理</div>
          </div>
          <span style={{ fontSize: 36 }}>☀️</span>
        </div>
      </Card>

      {/* 快捷入口 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { icon: '📰', label: '今日新闻', key: 'news' },
          { icon: '🌤️', label: '天气预报', key: 'weather' },
          { icon: '🔧', label: '家庭任务', key: 'tasks' },
          { icon: '💻', label: '数码资讯', key: 'tech' },
          { icon: '💙', label: '健康档案', key: 'health' }
        ].map(item => (
          <QuickEntry key={item.key} menuKey={item.key} icon={item.icon} label={item.label} />
        ))}
      </div>

      {/* 今日新闻速览 */}
      <div>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>📰 今日要闻</h3>
        {dadNews.slice(0, 2).map((news, i) => (
          <Card key={i} onClick={() => useAppStore.getState().setActiveMenu('news')}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{news.title}</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
              {news.source} · {news.time}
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

function DadNews() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>📰 今日新闻</h3>
      {dadNews.map((news, i) => (
        <Card key={i}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{news.title}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-text-secondary)' }}>
            <span>{news.source}</span>
            <span>{news.time}</span>
          </div>
        </Card>
      ))}
    </div>
  )
}

function DadWeather() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>🌤️ 天气预报</h3>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 8 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>☀️</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--role-primary)' }}>31°C</div>
          <div style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginTop: 4 }}>晴 · 深圳</div>
        </div>
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
        {[
          { day: '周一', icon: '☀️', temp: '31°' },
          { day: '周二', icon: '⛅', temp: '29°' },
          { day: '周三', icon: '🌧️', temp: '27°' },
          { day: '周四', icon: '⛅', temp: '28°' }
        ].map((w, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 12, padding: '12px 6px',
            textAlign: 'center', border: '1px solid var(--color-border)'
          }}>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>{w.day}</div>
            <div style={{ fontSize: 24, margin: '6px 0' }}>{w.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{w.temp}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DadTasks() {
  const [tasks, setTasks] = useState(familyTasks)
  function toggle(i: number) {
    const updated = [...tasks]
    updated[i] = { ...updated[i], done: !updated[i].done }
    setTasks(updated)
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>🔧 家庭任务</h3>
      {tasks.map((t, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button onClick={() => toggle(i)} style={{
              width: 22, height: 22, borderRadius: 6, border: '2px solid',
              borderColor: t.done ? 'var(--color-success)' : 'var(--color-border)',
              background: t.done ? 'var(--color-success)' : 'transparent',
              color: '#fff', fontSize: 12, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>{t.done ? '✓' : ''}</button>
            <span style={{
              flex: 1, fontSize: 14,
              textDecoration: t.done ? 'line-through' : 'none',
              color: t.done ? 'var(--color-text-secondary)' : 'var(--color-text)'
            }}>{t.text}</span>
            <span style={{
              padding: '2px 8px', borderRadius: 8, fontSize: 11,
              background: 'var(--role-primary-light)', color: 'var(--role-primary)'
            }}>{t.category}</span>
          </div>
        </Card>
      ))}
    </div>
  )
}

function DadTech() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>💻 数码资讯</h3>
      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>iPhone 16 Pro 评测：A18 Pro芯片性能暴涨</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>数码爱好者 · 3小时前</div>
      </Card>
      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>2024智能家居选购指南：从入门到全屋智能</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>科技生活 · 昨天</div>
      </Card>
      <Card>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>比亚迪海豹06 DM-i上市：油耗低至2.9L</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>汽车之家 · 2天前</div>
      </Card>
    </div>
  )
}

function DadHealth() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>💙 健康档案</h3>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 8 }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>💙</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>最近一次体检</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>2026年3月 · 各项指标正常</div>
        </div>
      </Card>
      <Card>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>📋 健康数据</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>体重</span><span style={{ fontWeight: 600 }}>72kg</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>血压</span><span style={{ fontWeight: 600 }}>118/76</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>静息心率</span><span style={{ fontWeight: 600 }}>68 bpm</span>
          </div>
        </div>
      </Card>
      <Card>
        <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
          ⏰ 下次体检建议：2026年9月
        </div>
      </Card>
    </div>
  )
}
