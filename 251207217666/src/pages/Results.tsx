import { useNavigate } from 'react-router-dom';
import { useAssessment } from '@/contexts/AssessmentContext';
import BottleChart from '@/components/BottleChart';
import ShareButton from '@/components/ShareButton';
import { getContrastTypeDescription, getMethodDescription } from '@/data/questions';
import { motion } from 'framer-motion';

export default function Results() {
  const navigate = useNavigate();
  const { resultData, resetAssessment } = useAssessment();
  
  // 如果没有结果数据，重定向到首页
  if (!resultData) {
    navigate('/');
    return null;
  }
  
  // 准备结果区块动画变体
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };
  
  const sectionTransition = {
    duration: 0.5,
    ease: 'easeOut',
  };
  
  return (
    <div className="min-h-screen bg-pink-50 py-12 px-4 pb-24">
      <div className="max-w-md mx-auto">
        {/* 结果标题 */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-light text-gray-800 mb-3">你的羞涩探索报告</h1>
          <div className="w-20 h-1 bg-pink-300 rounded-full mx-auto"></div>
        </div>
        
        {/* 区块一：什么样的反差令你心动 */}
        {resultData.高分得反差类型.length > 0 && (
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            transition={sectionTransition}
            className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-pink-100"
          >
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <i className="fa-solid fa-heart text-pink-500 mr-2"></i>
              什么样的反差令你心动
            </h3>
            <div className="space-y-4">
              {resultData.高分得反差类型.map((type) => (
                <div key={type} className="p-4 bg-pink-50 rounded-xl">
                  <h4 className="font-medium text-pink-700 mb-1">{type}</h4>
                  <p className="text-sm text-gray-600">{getContrastTypeDescription(type)}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}
        
        {/* 区块二：什么样的方式能强化你的感受 */}
        {resultData.高分得方式.length > 0 && (
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            transition={{ ...sectionTransition, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-pink-100"
          >
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <i className="fa-solid fa-magic text-pink-500 mr-2"></i>
              什么样的方式能强化你的感受
            </h3>
            <div className="space-y-4">
              {resultData.高分得方式.map((method) => (
                <div key={method} className="p-4 bg-pink-50 rounded-xl">
                  <h4 className="font-medium text-pink-700 mb-1">{method}</h4>
                  <p className="text-sm text-gray-600">{getMethodDescription(method)}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}
        
        {/* 区块三：我喜欢的瓶子图示 */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          transition={{ ...sectionTransition, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-pink-100"
        >
          <h3 className="text-lg font-medium text-gray-800 mb-6 flex items-center">
            <i className="fa-solid fa-flask text-pink-500 mr-2"></i>
            我喜欢的瓶子图示
          </h3>
          <BottleChart resultData={resultData} />
        </motion.section>
        
        {/* 区块四：我最喜欢的组合 */}
        {resultData.最高得分组合.length > 0 && (
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            transition={{ ...sectionTransition, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-pink-100"
          >
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <i className="fa-solid fa-star text-pink-500 mr-2"></i>
              我最喜欢的组合
            </h3>
            <div className="space-y-4">
              {resultData.最高得分组合.map((item, index) => (
                <div 
                  key={item.name} 
                  className="p-4 border border-gray-100 rounded-xl transition-all duration-300 hover:shadow-sm"
                >
                  <div className="flex items-center mb-2">
                    <div className="w-6 h-6 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center text-xs font-medium mr-2">
                      {index + 1}
                    </div>
                    <h4 className="font-medium text-gray-800">{item.name}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}
        
        {/* 分享按钮 */}
        <ShareButton />
        
        {/* 重新测试按钮 */}
        <button
          onClick={() => {
            resetAssessment();
            navigate('/');
          }}
          className="mt-4 w-full py-2.5 px-6 rounded-full text-sm font-medium text-gray-600 transition-all duration-300 flex items-center justify-center hover:bg-gray-100"
        >
          <i className="fa-solid fa-redo mr-2"></i>
          重新测试
        </button>
      </div>
      
      {/* 底部版权信息 */}
      <div className="text-center text-xs text-gray-500 mt-16">
        Designed by 阿狸&边边
      </div>
    </div>
  );
}