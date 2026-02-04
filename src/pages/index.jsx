import React from 'react'

// 使用 Vite 的 import.meta.glob 自动加载 pages 目录下的所有 jsx 文件
const pageModules = import.meta.glob('./*.jsx', { eager: true })

// 生成页面列表（排除 index.jsx 自己）
const pages = Object.keys(pageModules)
  .filter(path => !path.includes('index.jsx'))
  .map(path => {
    const fileName = path.replace('./', '').replace('.jsx', '')
    const module = pageModules[path]

    // 尝试从模块获取标题，如果没有则使用文件名
    const title = module.title || formatTitle(fileName)

    return {
      name: fileName,
      title
    }
  })

// 格式化文件名为标题
function formatTitle (fileName) {
  return fileName
    .split(/[-_]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export default function PageList () {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '16px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '12px',
          color: '#1a202c'
        }}>
          📄 JSX Runner
        </h1>
        <p style={{
          color: '#718096',
          marginBottom: '32px',
          fontSize: '16px'
        }}>
          选择一个页面查看
        </p>

        <div style={{
          display: 'grid',
          gap: '16px'
        }}>
          {pages.map((page) => (
            <a
              key={page.name}
              href={`/?page=${page.name}`}
              style={{
                display: 'block',
                padding: '20px 24px',
                background: '#f7fafc',
                border: '2px solid #e2e8f0',
                borderRadius: '12px',
                textDecoration: 'none',
                color: '#2d3748',
                transition: 'all 0.2s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#edf2f7'
                e.currentTarget.style.borderColor = '#667eea'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.15)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f7fafc'
                e.currentTarget.style.borderColor = '#e2e8f0'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    marginBottom: '4px'
                  }}>
                    {page.title}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: '#a0aec0',
                    fontFamily: 'Monaco, Consolas, monospace'
                  }}>
                    {page.name}.jsx
                  </div>
                </div>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ color: '#cbd5e0' }}
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </div>
            </a>
          ))}
        </div>

        <div style={{
          marginTop: '32px',
          padding: '16px',
          background: '#edf2f7',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#4a5568'
        }}>
          <strong>💡 提示：</strong> 点击任意页面即可预览渲染效果
        </div>
      </div>
    </div>
  )
}
