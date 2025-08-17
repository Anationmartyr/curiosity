import { useEffect, useState } from 'react';
import { ResultData } from '@/contexts/AssessmentContext';

interface BottleChartProps {
  resultData: ResultData;
}

// 瓶子组件
const Bottle = ({ 
  score, 
  maxScore = 324, 
  label,
  color = "#FF85A2"
}: { 
  score: number; 
  maxScore?: number; 
  label: string;
  color?: string;
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);
  
// 计算水位高度百分比 (1分为空瓶，324分为满水位)
const percentage = Math.max(0, Math.min(100, ((score - 1) / (maxScore - 1)) * 100));
  
  // 动画效果
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(percentage);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [percentage]);
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-16 h-32 border-2 border-gray-200 rounded-t-2xl overflow-hidden mb-2 bg-white">
        {/* 水位 */}
        <div 
          className="absolute bottom-0 left-0 right-0 transition-all duration-1500 ease-out"
          style={{ 
            height: `${animatedScore}%`, 
            backgroundColor: color,
            opacity: 0.8
          }}
        ></div>
      </div>
      <span className="text-xs text-gray-600 text-center">{label}</span>
    </div>
  );
};

// 瓶子图表组件
export default function BottleChart({ resultData }: BottleChartProps) {
  // 定义组合顺序和颜色
  const combinations = [
    { name: '衣着反差*氛围', color: '#FF85A2' },
    { name: '衣着反差*语言', color: '#FF9E7D' },
    { name: '衣着反差*身体', color: '#FFD3B5' },
    { name: '身份反差*氛围', color: '#B5EAD7' },
    { name: '身份反差*语言', color: '#C7CEEA' },
    { name: '身份反差*身体', color: '#F8B195' },
    { name: '想法反差*氛围', color: '#E2F0CB' },
    { name: '想法反差*语言', color: '#FFDAC1' },
    { name: '想法反差*身体', color: '#F2D0E0' }
  ];
  
  return (
    <div className="grid grid-cols-3 gap-6 mt-6">
      {combinations.map((combination) => (
        <Bottle
          key={combination.name}
          score={resultData.组合得分[combination.name as keyof typeof resultData.组合得分] || 0}
          label={combination.name}
          color={combination.color}
        />
      ))}
    </div>
  );
}