import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  const navigate = useNavigate();
  
  // 测试标题和介绍
  const testTitle = "每一种好奇都值得被认真探索";
  const testIntroduction = `
    如果你偶尔会喜欢羞涩的感觉
    我们想，和你一起认真看见其中一面的自己
    因什么触动，被什么唤起，为什么沉迷
    别怕，它只是具体的感受而已
  `;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white py-16 px-4">
      <div className="max-w-md mx-auto text-center">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-2xl md:text-3xl font-light text-gray-800 leading-relaxed">
            {testTitle}
          </h1>
          <div className="w-20 h-1 bg-pink-300 rounded-full mx-auto mt-5"></div>
    </motion.div>
    
    {/* 可爱图片区域 */}
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="flex justify-center my-8"
    >
      <div className="relative w-[40vw] h-[40vw] mx-auto">
        <img
          src="https://lf-code-agent.coze.cn/obj/x-ai-cn/251207217666/attachment/image_20250817171751.png"
          alt="可爱卡通形象"
          className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
        />
        {/* 装饰性圆环 */}
        <div className="absolute -inset-1 bg-gradient-to-r from-pink-200 to-blue-200 rounded-full blur-sm opacity-70"></div>
      </div>
    </motion.div>
    
    {/* 介绍 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-sm p-8 mb-12 border border-pink-100"
        >
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {testIntroduction}
          </p>
        </motion.div>
        
        {/* 开始测试按钮 */}
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          onClick={() => navigate('/questionnaire')}
          className="w-full max-w-xs mx-auto bg-pink-500 hover:bg-pink-600 text-white font-medium py-3.5 px-6 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
        >
          开始探索
          <i className="fa-solid fa-arrow-right ml-2"></i>
        </motion.button>
        
        {/* 底部版权信息 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center text-xs text-gray-500 mt-20"
        >
          Designed by 阿狸&边边
        </motion.div>
      </div>
    </div>
  );
}