import React, { useState } from 'react';
import { Card, Button, Badge } from '../components/UI';
import { QUIZZES } from '../constants';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const QuizView: React.FC = () => {
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentQuiz = QUIZZES[currentQuizIndex];

  const handleOptionSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === currentQuiz.correctAnswer) {
      setScore(prev => prev + currentQuiz.points);
    }
  };

  const handleNext = () => {
    if (currentQuizIndex < QUIZZES.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-8">
        <div className="w-24 h-24 bg-amber-50 text-amber-500 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
          <Trophy size={48} />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-serif text-surface-900">Quiz Completed!</h2>
          <p className="text-surface-600 text-lg">
            You earned <span className="text-brand-600 font-bold">{score} EcoPoints</span> today.
          </p>
        </div>
        <Button 
          variant="primary" 
          className="px-8 py-3"
          onClick={() => {
            setCurrentQuizIndex(0);
            setSelectedOption(null);
            setIsSubmitted(false);
            setScore(0);
            setShowResult(false);
          }}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-serif flex items-center gap-2">
          <HelpCircle className="text-brand-600" />
          Eco Knowledge Quiz
        </h3>
        <Badge color="brand">Question {currentQuizIndex + 1} of {QUIZZES.length}</Badge>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuizIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <Card className="p-8 space-y-8">
            <h4 className="text-xl font-medium text-surface-900 leading-relaxed">
              {currentQuiz.question}
            </h4>

            <div className="space-y-4">
              {currentQuiz.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleOptionSelect(i)}
                  className={`w-full p-5 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                    selectedOption === i 
                      ? isSubmitted 
                        ? i === currentQuiz.correctAnswer 
                          ? 'border-brand-500 bg-brand-50 text-brand-700' 
                          : 'border-red-500 bg-red-50 text-red-700'
                        : 'border-brand-500 bg-brand-50 text-brand-700'
                      : isSubmitted && i === currentQuiz.correctAnswer
                        ? 'border-brand-500 bg-brand-50 text-brand-700'
                        : 'border-surface-100 hover:border-surface-200 text-surface-600'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                  {isSubmitted && i === currentQuiz.correctAnswer && <CheckCircle2 size={20} className="text-brand-600" />}
                  {isSubmitted && selectedOption === i && i !== currentQuiz.correctAnswer && <XCircle size={20} className="text-red-600" />}
                </button>
              ))}
            </div>

            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-2xl ${selectedOption === currentQuiz.correctAnswer ? 'bg-brand-50 text-brand-800' : 'bg-surface-50 text-surface-800'}`}
              >
                <p className="text-sm font-medium mb-2">
                  {selectedOption === currentQuiz.correctAnswer ? 'Correct!' : 'Incorrect.'}
                </p>
                <p className="text-sm opacity-80">{currentQuiz.explanation}</p>
              </motion.div>
            )}

            <div className="flex justify-end pt-4">
              {!isSubmitted ? (
                <Button 
                  variant="primary" 
                  disabled={selectedOption === null}
                  onClick={handleSubmit}
                >
                  Submit Answer
                </Button>
              ) : (
                <Button 
                  variant="primary" 
                  className="flex items-center gap-2"
                  onClick={handleNext}
                >
                  {currentQuizIndex === QUIZZES.length - 1 ? 'Finish Quiz' : 'Next Question'} <ArrowRight size={18} />
                </Button>
              )}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
