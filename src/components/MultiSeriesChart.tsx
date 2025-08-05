import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Props {
  data: [number, (number | null)[]][];
  width?: number;
  height?: number;
}

const colors = ['blue', 'green', 'red'];

const MultiSeriesChart: React.FC<Props> = ({ data, width = 600, height = 300 }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const seriesCount = data[0][1].length;
    const filteredSeries = Array.from({ length: seriesCount }, (_, i) =>
      data
        .map(([x, y]) => [x, y[i]] as [number, number | null])
        .filter(d => d[1] !== null) as [number, number][]
    );

    const x = d3.scaleLinear()
      .domain(d3.extent(data, d => d[0]) as [number, number])
      .range([40, width - 20]);

    const allY = filteredSeries.flat();
    const y = d3.scaleLinear()
      .domain(d3.extent(allY, d => d[1]) as [number, number])
      .range([height - 30, 20]);

    filteredSeries.forEach((series, i) => {
      const line = d3.line<[number, number]>()
        .x(d => x(d[0]))
        .y(d => y(d[1]));

      svg.append('path')
        .datum(series)
        .attr('fill', 'none')
        .attr('stroke', colors[i])
        .attr('stroke-width', 2)
        .attr('d', line);
    });

    svg.append('g')
      .attr('transform', `translate(0,${height - 30})`)
      .call(d3.axisBottom(x));

    svg.append('g')
      .attr('transform', `translate(40,0)`)
      .call(d3.axisLeft(y));
  }, [data]);

  return <svg ref={svgRef} width={width} height={height} />;
};

export default MultiSeriesChart;
