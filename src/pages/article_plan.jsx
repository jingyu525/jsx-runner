import React from 'react'

export const title = '文章规划'

export default function ArticlePlan () {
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
        color: '#2d3748'
      }}>
        📝 文章规划
      </h1>
      <div style={{
        display: 'grid',
        gap: '24px',
        maxWidth: '800px'
      }}>
        <div style={{
          padding: '24px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#4a5568' }}>
            第一阶段：基础概念
          </h2>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#666', lineHeight: '1.8' }}>
            <li>什么是技术债</li>
            <li>技术债的常见形式</li>
            <li>识别技术债的方法</li>
          </ul>
        </div>
        <div style={{
          padding: '24px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#4a5568' }}>
            第二阶段：影响分析
          </h2>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#666', lineHeight: '1.8' }}>
            <li>技术债对开发效率的影响</li>
            <li>技术债对产品质量的影响</li>
            <li>技术债对团队士气的影响</li>
          </ul>
        </div>
        <div style={{
          padding: '24px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#4a5568' }}>
            第三阶段：解决方案
          </h2>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#666', lineHeight: '1.8' }}>
            <li>如何偿还技术债</li>
            <li>如何避免产生新的技术债</li>
            <li>技术债管理的最佳实践</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
