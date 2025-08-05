import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Props {
  data: [number, number | null][];
  width?: number;
  height?: number;
}

const SingleSeriesChart: React.FC<Props> = ({ data, width = 600, height = 300 }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const filtered = data.filter(d => d[1] !== null) as [number, number][];

    const x = d3.scaleLinear()
      .domain(d3.extent(filtered, d => d[0]) as [number, number])
      .range([40, width - 20]);

    const y = d3.scaleLinear()
      .domain(d3.extent(filtered, d => d[1]) as [number, number])
      .range([height - 30, 20]);

    const line = d3.line<[number, number]>()
      .x(d => x(d[0]))
      .y(d => y(d[1]));

    svg.append('path')
      .datum(filtered)
      .attr('fill', 'none')
      .attr('stroke', 'steelblue')
      .attr('stroke-width', 2)
      .attr('d', line);

    svg.append('g')
      .attr('transform', `translate(0,${height - 30})`)
      .call(d3.axisBottom(x));

    svg.append('g')
      .attr('transform', `translate(40,0)`)
      .call(d3.axisLeft(y));
  }, [data]);

  return <svg ref={svgRef} width={width} height={height} />;
};

export default SingleSeriesChart;
