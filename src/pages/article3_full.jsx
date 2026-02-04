import React from 'react'

export const title = '后端工程师的杠杆'

export default function Article3Full () {
  return (
    <div style={{
      minHeight: '100vh',
      padding: '40px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      maxWidth: '900px',
      margin: '0 auto'
    }}>
      <h1 style={{
        fontSize: '48px',
        fontWeight: 'bold',
        marginBottom: '24px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        后端工程师的杠杆
      </h1>
      <p style={{
        fontSize: '18px',
        color: '#666',
        lineHeight: '1.8',
        marginBottom: '32px'
      }}>
        如何利用工具、框架和最佳实践来放大你的影响力。
      </p>

      <div style={{
        display: 'grid',
        gap: '32px'
      }}>
        <section>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px 0', color: '#2d3748' }}>
            🎯 核心概念
          </h2>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8', margin: 0 }}>
            杠杆效应是指用相对较小的投入获得较大的产出。在后端开发中，我们可以通过选择合适的工具和建立正确的心态来实现杠杆效应。
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px 0', color: '#2d3748' }}>
            ⚙️ 三类杠杆
          </h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '20px' }}>
                1. 技术杠杆
              </h3>
              <p style={{ margin: 0, color: '#666', lineHeight: '1.6' }}>
                使用成熟的框架、工具和库，避免重复造轮子。例如使用 ORM、消息队列、缓存系统等。
              </p>
            </div>
            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '20px' }}>
                2. 流程杠杆
              </h3>
              <p style={{ margin: 0, color: '#666', lineHeight: '1.6' }}>
                建立自动化的开发流程、CI/CD 管道、代码审查机制，让系统为你工作，而不是你为系统工作。
              </p>
            </div>
            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
              borderRadius: '12px',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#2d3748', fontSize: '20px' }}>
                3. 团队杠杆
              </h3>
              <p style={{ margin: 0, color: '#666', lineHeight: '1.6' }}>
                通过知识分享、代码规范、文档和培训，让团队整体能力得到提升，一个人的知识成为团队的财富。
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px 0', color: '#2d3748' }}>
            💡 实践建议
          </h2>
          <ul style={{
            paddingLeft: '20px',
            color: '#666',
            lineHeight: '1.8',
            fontSize: '16px',
            margin: 0
          }}>
            <li>优先选择成熟的、广泛使用的解决方案</li>
            <li>投资工具链和自动化脚本</li>
            <li>建立完善的监控和日志系统</li>
            <li>编写可维护、可测试的代码</li>
            <li>保持学习和分享的习惯</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
