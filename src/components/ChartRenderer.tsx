import React from 'react';
import { type ChartData } from '../types/chart';
import SingleSeriesChart from './SingleSeriesChart';
import MultiSeriesChart from './MultiSeriesChart';

interface Props {
  chart: ChartData;
}

const ChartRenderer: React.FC<Props> = ({ chart }) => {
  const isMulti = Array.isArray(chart.data[0][1]);

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2>{chart.title}</h2>
      {isMulti ? (
        <MultiSeriesChart data={chart.data as [number, (number | null)[]][]} />
      ) : (
        <SingleSeriesChart data={chart.data as [number, number | null][]} />
      )}
    </div>
  );
};

export default ChartRenderer;
