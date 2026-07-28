import { useAppStore } from '../../store/useAppStore'
import { Card } from '../../components/Card'
import {
  dailyMenu, dressingGuide, englishCards, idiomCards,
  poetryCards, mathGames, vaccineSchedule
} from '../../data/seed'

export function BabyPage() {
  const { activeMenu } = useAppStore()

  if (!activeMenu) return <BabyHome />
  switch (activeMenu) {
    case 'menu': return <BabyMenu />
    case 'dressing': return <BabyDressing />
    case 'english': return <BabyEnglish />
    case 'idiom': return <BabyIdiom />
    case 'poetry': return <BabyPoetry />
    case 'math': return <BabyMath />
    case 'sleep': return <BabySleep />
    case 'vaccine': return <BabyVaccine />
    case 'album': return <BabyAlbum />
    default: return <BabyHome />
  }
}

function BabyHome() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* 今日概览卡片 */}
      <Card accent>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 4 }}>
              👶 宝宝 2岁6个月 · 今天
            </div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>
              {dailyMenu.lunch.name}
            </div>
          </div>
          <span style={{ fontSize: 36 }}>🍽️</span>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12, color: 'var(--color-text-secondary)' }}>
          <span>🌡️ 体温 36.5°C</span>
          <span>💤 午睡 1.5h</span>
          <span>🥛 奶量 400ml</span>
        </div>
      </Card>

      {/* 穿衣建议 */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 32 }}>{dressingGuide.weather.icon}</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{dressingGuide.weather.temp}°C {dressingGuide.weather.condition}</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>
              {dressingGuide.advice}
            </div>
          </div>
        </div>
      </Card>

      {/* 快速入口宫格 */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {[
          { icon: '🍽️', label: '每日菜单', key: 'menu' },
          { icon: '🔤', label: '英语启蒙', key: 'english' },
          { icon: '📚', label: '成语启蒙', key: 'idiom' },
          { icon: '📜', label: '古诗词', key: 'poetry' },
          { icon: '🔢', label: '数学启蒙', key: 'math' },
          { icon: '💉', label: '疫苗提醒', key: 'vaccine' }
        ].map(item => (
          <QuickEntry key={item.key} menuKey={item.key} icon={item.icon} label={item.label} />
        ))}
      </div>
    </div>
  )
}

function QuickEntry({ icon, label, menuKey }: { icon: string; label: string; menuKey: string }) {
  const { setActiveMenu } = useAppStore()
  return (
    <button
      onClick={() => setActiveMenu(menuKey)}
      style={{
        background: '#fff', borderRadius: 14, padding: '14px 8px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-card)'
      }}
    >
      <span style={{ fontSize: 28 }}>{icon}</span>
      <span style={{ fontSize: 11, color: 'var(--color-text)' }}>{label}</span>
    </button>
  )
}

/* ===== 各子页面 ===== */

function BabyMenu() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>📅 {dailyMenu.date}</h3>
      {[
        { emoji: '🌅', title: '早餐', content: dailyMenu.breakfast.name, note: dailyMenu.breakfast.note },
        { emoji: '☀️', title: '午餐', content: dailyMenu.lunch.name, note: dailyMenu.lunch.note },
        { emoji: '🌙', title: '晚餐', content: dailyMenu.dinner.name, note: dailyMenu.dinner.note }
      ].map(meal => (
        <Card key={meal.title}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <span style={{ fontSize: 24 }}>{meal.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 2 }}>{meal.title}</div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{meal.content}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>💡 {meal.note}</div>
            </div>
          </div>
        </Card>
      ))}
      <Card>
        <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 8 }}>🍪 加餐</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {dailyMenu.snacks.map((s, i) => (
            <span key={i} style={{
              padding: '4px 12px', borderRadius: 12, fontSize: 13,
              background: 'var(--role-primary-light)', color: 'var(--color-text)'
            }}>{s}</span>
          ))}
        </div>
      </Card>
    </div>
  )
}

function BabyDressing() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 8 }}>
          <div style={{ fontSize: 48, marginBottom: 8 }}>{dressingGuide.weather.icon}</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--role-primary)' }}>
            {dressingGuide.weather.temp}°C
          </div>
          <div style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            {dressingGuide.weather.condition}
          </div>
        </div>
      </Card>
      <Card>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <span style={{ fontSize: 24 }}>👕</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>今日穿衣建议</div>
            <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--color-text)' }}>
              {dressingGuide.advice}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

function BabyEnglish() {
  const [current, setCurrent] = useState(0)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>🔤 高频词卡 (2-3岁)</h3>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 8 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>{englishCards[current].emoji}</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--role-primary)', marginBottom: 4 }}>
            {englishCards[current].word}
          </div>
          <div style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
            {englishCards[current].phonetic}
          </div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>{englishCards[current].translation}</div>
        </div>
      </Card>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
        <button onClick={() => setCurrent(c => (c - 1 + englishCards.length) % englishCards.length)}
          style={{ padding: '10px 20px', borderRadius: 20, background: 'var(--role-primary-light)', fontSize: 14 }}>
          ← 上一张
        </button>
        <button onClick={() => speakWord(englishCards[current].word)}
          style={{ padding: '10px 20px', borderRadius: 20, background: 'var(--role-primary)', color: '#fff', fontSize: 14 }}>
          🔊 听发音
        </button>
        <button onClick={() => setCurrent(c => (c + 1) % englishCards.length)}
          style={{ padding: '10px 20px', borderRadius: 20, background: 'var(--role-primary-light)', fontSize: 14 }}>
          下一张 →
        </button>
      </div>
    </div>
  )
}

function BabyIdiom() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>📚 成语启蒙</h3>
      {idiomCards.map((item, i) => (
        <Card key={i}>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--role-primary)', marginBottom: 4 }}>
            {item.idiom}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 6 }}>
            {item.pinyin}
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.5 }}>{item.meaning}</div>
        </Card>
      ))}
    </div>
  )
}

function BabyPoetry() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>📜 古诗词启蒙</h3>
      {poetryCards.map((poem, i) => (
        <Card key={i} accent>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>
            {poem.title} <span style={{ fontSize: 12, color: 'var(--color-text-secondary)', fontWeight: 400 }}>
              ——{poem.author}
            </span>
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--color-text)', whiteSpace: 'pre-line' }}>
            {poem.content}
          </div>
        </Card>
      ))}
    </div>
  )
}

function BabyMath() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>🔢 数学启蒙游戏</h3>
      {mathGames.map((game, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 36 }}>{game.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{game.title}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 2 }}>{game.desc}</div>
              <span style={{
                display: 'inline-block', marginTop: 6, padding: '2px 10px', borderRadius: 8,
                background: 'var(--role-primary-light)', fontSize: 11
              }}>{game.age}</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function BabySleep() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>😴 作息记录</h3>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 8 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>😴</div>
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>昨日睡眠</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--role-primary)' }}>12.5h</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            午睡 2h · 夜间 10.5h
          </div>
        </div>
      </Card>
      <Card>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>📋 2-3岁推荐作息</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          {[
            { time: '7:00', event: '起床 + 洗漱' },
            { time: '7:30', event: '早餐' },
            { time: '12:00', event: '午餐' },
            { time: '13:00-14:30', event: '午睡' },
            { time: '18:00', event: '晚餐' },
            { time: '20:30', event: '洗澡 + 睡前故事' },
            { time: '21:00', event: '熄灯睡觉' }
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 12 }}>
              <span style={{ color: 'var(--role-primary)', fontWeight: 600, minWidth: 80 }}>{item.time}</span>
              <span>{item.event}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function BabyVaccine() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>💉 疫苗/体检提醒</h3>
      {vaccineSchedule.map((v, i) => (
        <Card key={i}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{v.age}</div>
              <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{v.vaccine}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                📅 {v.date}
              </div>
            </div>
            <span style={{
              padding: '4px 12px', borderRadius: 12, fontSize: 12,
              background: v.done ? 'var(--color-success)' : '#FFF3E0',
              color: v.done ? '#fff' : '#E65100'
            }}>{v.done ? '✅ 已接种' : '⏳ 待接种'}</span>
          </div>
        </Card>
      ))}
    </div>
  )
}

function BabyAlbum() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h3 style={{ fontSize: 16, fontWeight: 700 }}>📷 成长相册</h3>
      <Card accent>
        <div style={{ textAlign: 'center', padding: 20 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>记录宝宝的每一个精彩瞬间</div>
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
            点击上传照片，自动按时间线整理
          </div>
          <button style={{
            marginTop: 16, padding: '10px 24px', borderRadius: 20,
            background: 'var(--role-primary)', color: '#fff', fontSize: 14
          }}>📸 上传照片</button>
        </div>
      </Card>
      <Card>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>🏆 近期里程碑</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
          <div>🎂 2岁生日派对 (6个月前)</div>
          <div>🗣️ 会说完整句子 (4个月前)</div>
          <div>🚽 开始如厕训练 (2个月前)</div>
        </div>
      </Card>
    </div>
  )
}

function speakWord(word: string) {
  if (!('speechSynthesis' in window)) return
  const u = new SpeechSynthesisUtterance(word)
  u.lang = 'en-US'
  u.rate = 0.7
  speechSynthesis.cancel()
  speechSynthesis.speak(u)
}

import { useState } from 'react'
