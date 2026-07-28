import { ReactNode } from 'react'
import { useAppStore } from '../store/useAppStore'
import { roleMenus, roleLabels, roleIcons } from '../data/seed'

interface LayoutProps { children: ReactNode }

export function Layout({ children }: LayoutProps) {
  const { role, setRole, activeMenu, setActiveMenu } = useAppStore()
  const menus = roleMenus[role]
  const roles: Array<'dad' | 'mom' | 'baby'> = ['dad', 'mom', 'baby']

  return (
    <div data-role={role} style={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      {/* 顶部 Header */}
      <header style={{
        padding: '14px 16px',
        background: '#fff',
        borderBottom: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
        zIndex: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>🏠</span>
          <span style={{ fontWeight: 700, fontSize: 17, color: 'var(--color-text)' }}>阿紫家庭空间</span>
        </div>
        <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
          {new Date().getMonth() + 1}/{new Date().getDate()}
        </span>
      </header>

      {/* 中部：左侧二级菜单 + 右侧内容 */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* 左侧二级菜单栏 */}
        <nav style={{
          width: 'var(--sidebar-width)',
          minWidth: 'var(--sidebar-width)',
          background: 'var(--role-primary)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 10,
          gap: 2,
          overflow: 'auto',
          zIndex: 5
        }}>
          {/* 当前角色指示 */}
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            color: '#fff', marginBottom: 8
          }}>
            <span style={{ fontSize: 20 }}>{roleIcons[role]}</span>
            <span style={{ fontSize: 9 }}>{roleLabels[role]}</span>
          </div>

          {/* 分隔线 */}
          <div style={{ width: 32, height: 1, background: 'rgba(255,255,255,0.2)', marginBottom: 4 }} />

          {/* 二级菜单项 */}
          {menus.map(menu => (
            <button
              key={menu.key}
              onClick={() => setActiveMenu(activeMenu === menu.key ? '' : menu.key)}
              title={menu.label}
              style={{
                width: 52, height: 44, borderRadius: 12,
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                background: activeMenu === menu.key ? 'rgba(255,255,255,0.25)' : 'transparent',
                border: activeMenu === menu.key ? '2px solid rgba(255,255,255,0.4)' : '2px solid transparent',
                color: '#fff',
                transition: 'all 0.15s',
                opacity: activeMenu === menu.key ? 1 : 0.7
              }}
            >
              <span style={{ fontSize: 16 }}>{menu.icon}</span>
              <span style={{ fontSize: 8, marginTop: 1 }}>{menu.label}</span>
            </button>
          ))}
        </nav>

        {/* 右侧内容区 */}
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column',
          background: 'var(--role-bg)', overflow: 'hidden'
        }}>
          {/* 面包屑 */}
          <div style={{
            padding: '10px 16px',
            background: '#fff',
            borderBottom: '1px solid var(--color-border)',
            display: 'flex', alignItems: 'center', gap: 6,
            flexShrink: 0
          }}>
            <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              {roleLabels[role]}空间
            </span>
            {activeMenu && (
              <>
                <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>›</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--role-primary)' }}>
                  {menus.find(m => m.key === activeMenu)?.label}
                </span>
              </>
            )}
          </div>

          {/* 可滚动内容 */}
          <main style={{ flex: 1, overflow: 'auto', padding: 16 }}>
            {children}
          </main>
        </div>
      </div>

      {/* 底部一级菜单：角色切换 */}
      <nav style={{
        display: 'flex',
        background: '#fff',
        borderTop: '1px solid var(--color-border)',
        paddingBottom: 'var(--safe-bottom)',
        flexShrink: 0,
        zIndex: 10
      }}>
        {roles.map(r => {
          const active = role === r
          return (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                flex: 1,
                padding: '10px 0',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                color: active ? '#fff' : 'var(--color-text-secondary)',
                background: active ? 'var(--role-primary)' : 'transparent',
                margin: active ? '0' : '4px 4px',
                borderRadius: active ? 0 : 14,
                transition: 'all 0.2s',
                fontWeight: active ? 600 : 400,
                fontSize: 13
              }}
            >
              <span style={{ fontSize: 22 }}>{roleIcons[r]}</span>
              <span style={{ fontSize: 10 }}>{roleLabels[r]}</span>
              {active && (
                <span style={{
                  position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                  width: 24, height: 3, borderRadius: '0 0 3px 3px',
                  background: '#fff'
                }} />
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
