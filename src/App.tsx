import React, { useEffect, useState } from 'react';
import ChartRenderer from './components/ChartRenderer';
import { type ChartData } from './types/chart';

const App: React.FC = () => {
  const [charts, setCharts] = useState<ChartData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('https://gist.githubusercontent.com/neysidev/15a03751c9732a5a13b4ff1e1a3afe8d/raw/50b9524ba3a3bfdfcee166cd0afafd8f48ed2049/data.json')
      .then(res => {
        if (!res.ok) throw new Error('خطا در بارگذاری داده‌ها');
        return res.json();
      })
      .then(setCharts)
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>React + TypeScript + D3 Chart Viewer</h1>
      {charts.map((chart, i) => (
        <ChartRenderer key={i} chart={chart} />
      ))}
    </div>
  );
};

export default App;
