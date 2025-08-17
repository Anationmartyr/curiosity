import { useState } from 'react';
import { toast } from 'sonner';

export default function ShareButton() {
  const [isCopied, setIsCopied] = useState(false);
  
  const copyToClipboard = async () => {
    try {
      const currentUrl = window.location.href;
      await navigator.clipboard.writeText(currentUrl);
      setIsCopied(true);
      toast.success('链接已复制到剪贴板！');
      
      // 2秒后重置状态
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (err) {
      toast.error('复制失败，请手动复制链接');
      console.error('Failed to copy: ', err);
    }
  };
  
  return (
    <button
      onClick={copyToClipboard}
      className="mt-8 w-full py-3 px-6 rounded-full bg-pink-500 text-white font-medium text-sm transition-all duration-300 flex items-center justify-center hover:bg-pink-600 shadow-md hover:shadow-lg"
    >
      {isCopied ? (
        <>
          <i className="fa-solid fa-check mr-2"></i>
          已复制链接
        </>
      ) : (
        <>
          <i className="fa-solid fa-share-alt mr-2"></i>
          分享我的测评结果
        </>
      )}
    </button>
  );
}