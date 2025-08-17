import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestionComponent from '@/components/Question';
import Pagination from '@/components/Pagination';
import { useAssessment } from '@/contexts/AssessmentContext';
import { getQuestionsByPage } from '@/data/questions';

export default function Questionnaire() {
  const navigate = useNavigate();
  const { currentPage, setCurrentPage, answers, setAnswer, calculateResults } = useAssessment();
  
  // 获取当前页题目
  const questions = getQuestionsByPage(currentPage);
  const totalPages = 3; // 共18题，每页6题
  
  // 检查是否已回答当前页所有问题
  const isCurrentPageComplete = questions.every(question => answers[question.id] !== undefined);
  
  // 页面变化时滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);
  
  // 处理页面变更
  const handlePageChange = (page: number) => {
    // 如果是前进到下一页，检查当前页是否已完成
    if (page > currentPage && !isCurrentPageComplete) {
      return;
    }
    
    setCurrentPage(page);
  };
  
  // 处理提交
  const handleSubmit = () => {
    if (!isCurrentPageComplete) {
      return;
    }
    
    calculateResults();
    navigate('/results');
  };
  
  return (
    <div className="min-h-screen bg-pink-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        {/* 问卷标题 */}
        <div className="text-center mb-10">
          <h2 className="text-xl font-medium text-gray-700">想象你是否会喜欢下列场景</h2>
          <div className="w-16 h-1 bg-pink-300 rounded-full mx-auto mt-3"></div>
        </div>
        
        {/* 题目列表 */}
        <div className="space-y-4">
          {questions.map((question) => (
            <QuestionComponent
              key={question.id}
              question={question}
              selectedValue={answers[question.id]}
              onSelect={setAnswer}
            />
          ))}
         </div>
         
          {/* 增加底部空间防止与分页控制器重叠 */}
          <div className="h-40"></div>
        
        {/* 分页控制器 */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}