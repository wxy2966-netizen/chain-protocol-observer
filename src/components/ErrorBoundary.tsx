import React from 'react';

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('页面渲染发生未捕获异常:', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            padding: '24px',
            color: '#f3f5f8',
            background: '#080a0f',
            fontFamily: 'monospace',
            textAlign: 'center',
          }}
        >
          <h2 style={{ color: '#f43f5e', margin: 0 }}>页面渲染出现异常，已阻止黑屏崩溃</h2>
          <p style={{ color: '#9aa5b8', maxWidth: '640px', wordBreak: 'break-all' }}>
            {this.state.error.message}
          </p>
          <button
            onClick={this.handleReset}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: '#f59e0b',
              color: '#000',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            尝试恢复
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
