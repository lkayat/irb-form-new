import React from 'react';
import { FORM_SECTIONS, FormSection } from '../types/form';

interface StepIndicatorProps {
  currentSection: FormSection;
  onSectionClick: (section: FormSection) => void;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentSection,
  onSectionClick,
}) => {
  const currentIndex = FORM_SECTIONS.findIndex((s) => s.id === currentSection);

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-wrap gap-1 justify-center">
        {FORM_SECTIONS.map((section, index) => {
          const isActive = section.id === currentSection;
          const isPast = index < currentIndex;

          return (
            <button
              key={section.id}
              onClick={() => onSectionClick(section.id)}
              className={`
                px-2 py-1 text-xs rounded-md transition-colors
                ${isActive
                  ? 'bg-blue-600 text-white font-semibold'
                  : isPast
                    ? 'bg-green-100 text-green-800 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
              title={section.title}
            >
              {section.shortTitle}
            </button>
          );
        })}
      </div>
      <div className="mt-3 text-center">
        <span className="text-sm text-gray-500">
          Step {currentIndex + 1} of {FORM_SECTIONS.length}
        </span>
        <span className="mx-2 text-gray-300">|</span>
        <span className="text-sm font-medium text-gray-700">
          {FORM_SECTIONS[currentIndex].title}
        </span>
      </div>
    </div>
  );
};
