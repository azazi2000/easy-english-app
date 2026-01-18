
import React, { useState, useEffect } from 'react';
import { Trophy, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { playTextToSpeech } from '../services/audioService';

interface GameProps {
  type: 'matching' | 'sentence';
  onComplete: (score: number) => void;
  language: 'Arabic' | 'English';
}

const GameInterface: React.FC<GameProps> = ({ type, onComplete, language }) => {
  const [score, setScore] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const sentences = [
    { words: ['The', 'cat', 'is', 'on', 'the', 'mat'], correct: 'The cat is on the mat' },
    { words: ['I', 'love', 'learning', 'English'], correct: 'I love learning English' },
    { words: ['Water', 'is', 'essential', 'for', 'life'], correct: 'Water is essential for life' }
  ];

  const [selectedWords, setSelectedWords] = useState<string[]>([]);

  const handleWordClick = (word: string) => {
    if (selectedWords.includes(word)) return;
    setSelectedWords([...selectedWords, word]);
  };

  const checkSentence = () => {
    const built = selectedWords.join(' ');
    if (built === sentences[currentStep].correct) {
      setFeedback('correct');
      setScore(score + 10);
      playTextToSpeech(built);
      setTimeout(() => {
        if (currentStep < sentences.length - 1) {
          setCurrentStep(currentStep + 1);
          setSelectedWords([]);
          setFeedback(null);
        } else {
          onComplete(score + 10);
        }
      }, 2000);
    } else {
      setFeedback('wrong');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-xl max-w-2xl mx-auto border-4 border-blue-50">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          {type === 'sentence' ? 'Sentence Maker' : 'Matching Challenge'}
        </h2>
        <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-full text-yellow-600 font-bold">
          <Trophy size={20} />
          <span>{score} pts</span>
        </div>
      </div>

      <div className="min-h-[300px] flex flex-col items-center justify-center">
        {type === 'sentence' && (
          <div className="w-full">
            <p className="text-center text-gray-500 mb-6 font-medium">Arrange the words to form a correct sentence:</p>
            
            <div className="bg-gray-50 p-6 rounded-2xl mb-8 min-h-[80px] flex flex-wrap gap-2 items-center justify-center border-2 border-dashed border-gray-200">
              {selectedWords.map((word, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedWords(selectedWords.filter((_, i) => i !== idx))}
                  className="bg-blue-500 text-white px-4 py-2 rounded-xl font-bold shadow-md hover:scale-105 transition-transform"
                >
                  {word}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {sentences[currentStep].words
                .sort(() => Math.random() - 0.5)
                .map((word, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleWordClick(word)}
                    disabled={selectedWords.includes(word)}
                    className={`px-5 py-3 rounded-2xl font-semibold transition-all shadow-sm ${
                      selectedWords.includes(word) 
                        ? 'bg-gray-100 text-gray-300' 
                        : 'bg-white text-gray-700 hover:bg-blue-50 hover:border-blue-300 border-2 border-gray-100'
                    }`}
                  >
                    {word}
                  </button>
                ))}
            </div>

            <div className="mt-12 flex justify-center gap-4">
              <button 
                onClick={() => setSelectedWords([])}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 transition-colors"
              >
                <RotateCcw size={18} /> Reset
              </button>
              <button 
                onClick={checkSentence}
                className="px-10 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold shadow-lg hover:shadow-blue-200 transition-all hover:-translate-y-1"
              >
                Check
              </button>
            </div>
          </div>
        )}

        {feedback === 'correct' && (
          <div className="fixed inset-0 flex items-center justify-center bg-white/50 backdrop-blur-sm z-50">
            <div className="bg-white p-12 rounded-full shadow-2xl animate-bounce">
              <CheckCircle2 size={120} className="text-green-500" />
            </div>
          </div>
        )}
        {feedback === 'wrong' && (
          <div className="absolute animate-shake">
            <XCircle size={80} className="text-red-500" />
          </div>
        )}
      </div>
    </div>
  );
};

export default GameInterface;
