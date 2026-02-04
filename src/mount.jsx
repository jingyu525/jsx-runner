import React from 'react'
import ReactDOM from 'react-dom/client'

// 根据 URL 参数决定加载哪个页面
const params = new URLSearchParams(window.location.search)
const page = params.get('page')

let Component

if (!page) {
  // 没有指定页面，显示列表
  Component = (await import('./pages/index.jsx')).default
} else {
  // 动态加载指定页面
  try {
    Component = (await import(`./pages/${page}.jsx`)).default
  } catch (error) {
    // 页面不存在，显示错误
    Component = () => (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f7fafc',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '40px',
          background: 'white',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>404</h1>
          <p style={{ color: '#718096', marginBottom: '24px' }}>
            页面 <code style={{ background: '#edf2f7', padding: '4px 8px', borderRadius: '4px' }}>{page}</code> 不存在
          </p>
          <a
            href="/"
            style={{
              display: 'inline-block',
              padding: '12px 24px',
              background: '#667eea',
              color: 'white',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '600'
            }}
          >
            返回首页
          </a>
        </div>
      </div>
    )
  }
}

// 挂载到 root
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Component />
  </React.StrictMode>
)
