import { useState } from 'react';
import { Question } from '@/contexts/AssessmentContext';
import { cn } from '@/lib/utils';

interface QuestionProps {
  question: Question;
  selectedValue: number | undefined;
  onSelect: (questionId: number, value: number) => void;
}

export default function QuestionComponent({ question, selectedValue, onSelect }: QuestionProps) {  
  return (
    <div className="mb-8 p-5 bg-white rounded-xl shadow-sm border border-pink-100 transition-all duration-300 hover:shadow-md">
      <p className="text-gray-800 mb-4 text-base leading-relaxed">{question.text}</p>
      <div className="flex justify-between items-center">
        {[1, 2, 3, 4].map((value) => (
          <button
            key={value}
            onClick={() => onSelect(question.id, value)}
            className={cn(
              "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-105 focus:outline-none",
              selectedValue === value 
                ? "bg-pink-500 text-white shadow-md" 
                : "bg-gray-100 text-gray-600 hover:bg-pink-100"
            )}
            aria-label={`选择 ${value === 1 ? '非常讨厌' : value === 2 ? '一般' : value === 3 ? '比较喜欢' : '非常喜欢'}`}
          >
            <span className="font-medium">{value}</span>
          </button>
        ))}
      </div>
      <div className="flex justify-between mt-2 px-1">
        <span className="text-xs text-gray-500">非常讨厌</span>
        <span className="text-xs text-gray-500">一般</span>
        <span className="text-xs text-gray-500">比较喜欢</span>
        <span className="text-xs text-gray-500">非常喜欢</span>
      </div>
    </div>
  );
}