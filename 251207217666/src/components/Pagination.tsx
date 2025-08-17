import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onSubmit?: () => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange, onSubmit }: PaginationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm py-4 px-6 border-t border-gray-100 z-10">
      <div className="max-w-md mx-auto flex justify-between items-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={cn(
            "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center",
            currentPage === 1
              ? "opacity-50 cursor-not-allowed text-gray-400"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          )}
        >
          <i className="fa-solid fa-arrow-left mr-2 text-sm"></i>
          上一页
        </button>
        
        <div className="flex items-center space-x-1">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => onPageChange(index + 1)}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300",
                currentPage === index + 1
                  ? "bg-pink-500 text-white font-medium"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {index + 1}
            </button>
          ))}
        </div>
        
        {currentPage < totalPages ? (
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 flex items-center",
              currentPage === totalPages
                ? "opacity-50 cursor-not-allowed text-gray-400"
                : "bg-pink-500 text-white hover:bg-pink-600 shadow-sm hover:shadow"
            )}
          >
            下一页
            <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
          </button>
        ) : (
          <button
            onClick={onSubmit}
            className="px-6 py-2.5 rounded-full text-sm font-medium bg-pink-500 text-white hover:bg-pink-600 transition-all duration-300 shadow-sm hover:shadow flex items-center"
          >
            查看结果
            <i className="fa-solid fa-check ml-2 text-sm"></i>
          </button>
        )}
      </div>
    </div>
  );
}