import React, { useState, forwardRef } from 'react';

interface QuestionSectionProps {
  questionNumber: number;
  title: string;
  answer: string;
}

const QuestionSection = forwardRef<HTMLElement, QuestionSectionProps>(({ questionNumber, title, answer }, ref) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <h2>Question {questionNumber}</h2>
      <div 
        className="question"
        onClick={handleToggle}
        style={{ cursor: 'pointer' }}
      >
        <h3>{title}</h3>
        <div style={{ 
          maxHeight: isExpanded ? '500px' : '0', 
          overflow: 'hidden',
          transition: 'max-height 0.5s ease'
        }}>
          <p style={{ textAlign: 'left' }}>{answer}</p>
        </div>
        <div style={{ 
          color: '#ffd700', 
          marginTop: '10px',
          fontSize: '0.9rem'
        }}>
          {isExpanded ? '▼ Click to collapse' : '▶ Click to expand'}
        </div>
      </div>
    </>
  );
});

QuestionSection.displayName = 'QuestionSection';

export default QuestionSection;
