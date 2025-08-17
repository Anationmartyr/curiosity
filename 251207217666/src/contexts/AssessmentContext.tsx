import { createContext, useContext, useState, ReactNode } from 'react';

// 定义问题类型
export interface Question {
  id: number;
  text: string;
 反差类型: '衣着反差' | '身份反差' | '想法反差';
 方式: '氛围' | '语言' | '身体';
}

// 定义答案类型
export interface Answers {
  [questionId: number]: number;
}

// 定义结果类型
export interface ResultData {
  反差类型得分: {
    衣着反差: number;
    身份反差: number;
    想法反差: number;
  };
  方式得分: {
    氛围: number;
    语言: number;
    身体: number;
  };
  组合得分: {
    '衣着反差*氛围': number;
    '衣着反差*语言': number;
    '衣着反差*身体': number;
    '身份反差*氛围': number;
    '身份反差*语言': number;
    '身份反差*身体': number;
    '想法反差*氛围': number;
    '想法反差*语言': number;
    '想法反差*身体': number;
  };
  高分得反差类型: ('衣着反差' | '身份反差' | '想法反差')[];
  高分得方式: ('氛围' | '语言' | '身体')[];
  最高得分组合: Array<{
    name: string;
    score: number;
    description: string;
  }>;
}

// 定义上下文类型
interface AssessmentContextType {
  currentPage: number;
  setCurrentPage: (page: number) => void;
  answers: Answers;
  setAnswer: (questionId: number, value: number) => void;
  isComplete: boolean;
  setIsComplete: (complete: boolean) => void;
  resultData: ResultData | null;
  calculateResults: () => void;
  resetAssessment: () => void;
}

// 创建上下文
const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

// 提供者组件
export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [isComplete, setIsComplete] = useState(false);
  const [resultData, setResultData] = useState<ResultData | null>(null);

  // 设置答案
  const setAnswer = (questionId: number, value: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  // 计算结果
  const calculateResults = () => {
    // 计算反差类型得分
    const 反差类型得分 = {
      '衣着反差': 0,
      '身份反差': 0,
      '想法反差': 0
    };
    
    // 计算方式得分
    const 方式得分 = {
      '氛围': 0,
      '语言': 0,
      '身体': 0
    };
    
    // 这里需要实际的问题数据来计算得分
    // 暂时使用模拟数据，实际实现时需要替换为真实问题数据
    const mockQuestions = Array.from({ length: 18 }, (_, i) => ({
      id: i + 1,
      反差类型: ['衣着反差', '身份反差', '想法反差'][i % 3],
      方式: ['氛围', '语言', '身体'][Math.floor(i / 3) % 3]
    }));
    
    // 计算得分
    mockQuestions.forEach(question => {
      const score = answers[question.id] || 0;
      反差类型得分[question.反差类型] += score;
      方式得分[question.方式] += score;
    });
    
    // 计算组合得分
    const 组合得分: ResultData['组合得分'] = {
      '衣着反差*氛围': 反差类型得分['衣着反差'] * 方式得分['氛围'],
      '衣着反差*语言': 反差类型得分['衣着反差'] * 方式得分['语言'],
      '衣着反差*身体': 反差类型得分['衣着反差'] * 方式得分['身体'],
      '身份反差*氛围': 反差类型得分['身份反差'] * 方式得分['氛围'],
      '身份反差*语言': 反差类型得分['身份反差'] * 方式得分['语言'],
      '身份反差*身体': 反差类型得分['身份反差'] * 方式得分['身体'],
      '想法反差*氛围': 反差类型得分['想法反差'] * 方式得分['氛围'],
      '想法反差*语言': 反差类型得分['想法反差'] * 方式得分['语言'],
      '想法反差*身体': 反差类型得分['想法反差'] * 方式得分['身体']
    };
    
    // 筛选高分得反差类型 (>14)
    const 高分得反差类型 = Object.entries(反差类型得分)
      .filter(([_, score]) => score > 14)
      .map(([type]) => type as '衣着反差' | '身份反差' | '想法反差');
    
    // 筛选高分得方式 (>14)
    const 高分得方式 = Object.entries(方式得分)
      .filter(([_, score]) => score > 14)
      .map(([method]) => method as '氛围' | '语言' | '身体');
    
    // 组合得分描述
    const combinationDescriptions = {
      '氛围*衣着反差': '害羞来源于"被看见变化"的过程，喜欢由包裹到暴露的对比感',
      '语言*衣着反差': '语言是启动器，命令或描述让你感到被关注和掌控',
      '身体*衣着反差': '肢体接触直接触发害羞和兴奋，比视觉刺激更强烈',
      '氛围*身份反差': '喜欢被从日常权威或独立的角色，放置到柔弱/顺从的位置',
      '语言*身份反差': '喜欢语言打破社交面具，让你完全变成"另一种人"',
      '身体*身份反差': '用身体动作打破日常形象，让你切换成被动模式',
      '氛围*想法反差': '被无声地"看透"让你心虚，感到内心慌乱',
      '语言*想法反差': '直白揭穿内心的小欲望会让你羞到想逃',
      '身体*想法反差': '通过肢体的强势强迫你面对自己的欲望'
    };
    
    // 获取最高得分组合 (>225)
    const 最高得分组合 = Object.entries(组合得分)
      .map(([name, score]) => {
        // 反转名称顺序以匹配描述键 (方式*反差类型)
        const reversedName = name.split('*').reverse().join('*');
        return {
          name,
          score,
          description: combinationDescriptions[reversedName as keyof typeof combinationDescriptions] || ''
        };
      })
      .filter(item => item.score > 225)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    
    // 设置结果数据
    setResultData({
      反差类型得分,
      方式得分,
      组合得分,
      高分得反差类型,
      高分得方式,
      最高得分组合
    });
    
    setIsComplete(true);
  };

  // 重置测评
  const resetAssessment = () => {
    setCurrentPage(1);
    setAnswers({});
    setIsComplete(false);
    setResultData(null);
  };

  return (
    <AssessmentContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        answers,
        setAnswer,
        isComplete,
        setIsComplete,
        resultData,
        calculateResults,
        resetAssessment
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}

// 自定义hook便于使用上下文
export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}