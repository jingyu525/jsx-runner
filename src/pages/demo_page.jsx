import React from 'react'

export const title = '演示页面'

export default function DemoPage () {
  return (
    <div style={{
      minHeight: '100vh',
      padding: '40px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <h1 style={{
        fontSize: '48px',
        fontWeight: 'bold',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        演示页面
      </h1>
      <p style={{
        fontSize: '18px',
        color: '#666',
        lineHeight: '1.8',
        marginBottom: '32px'
      }}>
        这是一个演示页面，用于测试 JSX Runner 的自动加载功能。
      </p>
      <div style={{
        padding: '24px',
        background: '#f7fafc',
        borderRadius: '12px',
        borderLeft: '4px solid #667eea'
      }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#2d3748' }}>功能特性</h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#4a5568' }}>
          <li>自动扫描并加载 pages 目录下的所有 jsx 文件</li>
          <li>无需手动配置页面列表</li>
          <li>支持自定义页面标题</li>
          <li>自动生成页面导航链接</li>
        </ul>
      </div>
    </div>
  )
}
