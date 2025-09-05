import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Send, MessageCircle, Clock, CheckCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Question {
  id: string;
  question: string;
  answer: string;
  timestamp: string;
  status: string;
  priority: string;
}

const AskQuestions: React.FC = () => {
  const [question, setQuestion] = useState('');
  const queryClient = useQueryClient();

  const { data: questions = [], isLoading } = useQuery<Question[]>({
    queryKey: ['questions'],
    queryFn: async () => {
      const response = await fetch('http://localhost:5000/api/questions');
      const result = await response.json();
      return result.questions || [];
    },
  });

  const askMutation = useMutation({
    mutationFn: async (questionText: string) => {
      const response = await fetch('http://localhost:5000/api/questions/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: questionText }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit question');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions'] });
      setQuestion('');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      askMutation.mutate(question.trim());
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-100 to-orange-200 p-6 rounded-xl border border-orange-300">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">🙏</span>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-orange-800">हर हर महादेव</h1>
            <p className="text-orange-700 mt-1">Ask me anything about Simhastha 2028 - timings, routes, safety, and more!</p>
          </div>
        </div>
      </div>

      {/* Question Input */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
              Ask about darshan timings, routes, safety...
            </label>
            <div className="relative">
              <input
                id="question"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about darshan timings, routes, safety..."
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                disabled={askMutation.isPending}
              />
              <button
                type="submit"
                disabled={askMutation.isPending || !question.trim()}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 text-white p-2 rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
          
          {askMutation.error && (
            <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
              Failed to submit question. Please try again.
            </div>
          )}
        </form>
      </div>

      {/* Questions and Answers */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
          <MessageCircle size={24} className="text-orange-500 mr-2" />
          Recent Questions & Answers
        </h2>

        {isLoading ? (
          <div className="text-center py-8 text-gray-500">
            Loading questions...
          </div>
        ) : questions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No questions asked yet. Be the first to ask!
          </div>
        ) : (
          <div className="space-y-4">
            {questions.map((q) => (
              <div key={q.id} className="bg-gray-50 p-4 rounded-lg space-y-3">
                {/* Question */}
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-xs font-bold">Q</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 font-medium">{q.question}</p>
                    <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Clock size={12} className="mr-1" />
                        {formatDistanceToNow(new Date(q.timestamp), { addSuffix: true })}
                      </span>
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        q.status === 'answered' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {q.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Answer */}
                {q.answer && (
                  <div className="flex items-start space-x-3 ml-6">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle size={12} className="text-white" />
                    </div>
                    <div className="flex-1 bg-white p-3 rounded-lg border border-orange-200">
                      <p className="text-gray-700 text-sm leading-relaxed">{q.answer}</p>
                      <div className="mt-2 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded-full">From Guidelines</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AskQuestions;