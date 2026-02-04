import React from 'react'

export const title = '技术债的真相'

export default function Article2Full () {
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
        color: '#2d3748'
      }}>
        技术债的真相
      </h1>
      <p style={{
        fontSize: '18px',
        color: '#666',
        lineHeight: '1.8',
        marginBottom: '32px'
      }}>
        技术债是软件开发中不可避免的现象，但我们可以学会更好地管理它。
      </p>

      <div style={{
        padding: '24px',
        background: '#edf2f7',
        borderRadius: '8px',
        marginBottom: '32px',
        borderLeft: '4px solid #667eea'
      }}>
        <strong style={{ color: '#2d3748' }}>摘要：</strong>
        <span style={{ color: '#4a5568', marginLeft: '8px' }}>
          本文将深入探讨技术债的本质、成因以及如何有效地管理技术债，帮助团队在快速交付和代码质量之间找到平衡。
        </span>
      </div>

      <div style={{ display: 'grid', gap: '32px' }}>
        <section>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px 0', color: '#2d3748' }}>
            什么是技术债？
          </h2>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8', margin: 0 }}>
            技术债是指为了短期利益而采取的捷径或妥协，这些决策在当时可能是合理的，但会在未来造成额外的维护成本。
            就像金融债务一样，技术债需要偿还，否则利息会不断累积。
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px 0', color: '#2d3748' }}>
            技术债的类型
          </h2>
          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{
              padding: '16px',
              background: '#f7fafc',
              borderRadius: '8px',
              borderLeft: '4px solid #48bb78'
            }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#2d3748' }}>有意为之的技术债</h3>
              <p style={{ margin: 0, color: '#666' }}>
                团队明确知道这是技术债，但为了赶工期而做出的理性决策。
              </p>
            </div>
            <div style={{
              padding: '16px',
              background: '#f7fafc',
              borderRadius: '8px',
              borderLeft: '4px solid #ed8936'
            }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#2d3748' }}>无意形成的技术债</h3>
              <p style={{ margin: 0, color: '#666' }}>
                由于设计错误、经验不足或理解偏差而无意中产生的技术债。
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: '32px', margin: '0 0 16px 0', color: '#2d3748' }}>
            如何管理技术债
          </h2>
          <ul style={{
            paddingLeft: '20px',
            color: '#666',
            lineHeight: '1.8',
            fontSize: '16px',
            margin: 0
          }}>
            <li>定期进行代码审查和架构评审</li>
            <li>预留专门的时间偿还技术债</li>
            <li>在敏捷迭代中加入技术债改进任务</li>
            <li>建立技术债追踪机制</li>
            <li>培养团队的代码质量意识</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
