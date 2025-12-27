
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { StrategyData } from '../types';
import { COLORS } from '../constants';

interface RadarChartProps {
  data: StrategyData[];
}

const StrategyRadarChart: React.FC<RadarChartProps> = ({ data }) => {
  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis 
            dataKey="label" 
            tick={{ fill: '#6B7280', fontSize: 12, fontWeight: 600 }}
          />
          <Radar
            name="Proyecto"
            dataKey="value"
            stroke={COLORS.pink}
            fill={COLORS.pink}
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StrategyRadarChart;
