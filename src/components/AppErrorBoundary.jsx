import { Component } from 'react';

export default class AppErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() { return { failed: true }; }

  componentDidCatch(error) {
    console.error('Portfolio rendering failed:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="runtime-fallback section-shell">
      <p className="mono">F/W. / Portfolio</p>
      <h1>The page could not finish loading.</h1>
      <p>Refresh to try again, or return to the project index.</p>
      <a href="/#work">View selected work →</a>
    </main>;
  }
}
