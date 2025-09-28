import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle, XCircle, RotateCcw, Trophy, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface HymnData {
  mandala: number;
  hymn: number;
  text: string;
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hymnReference?: { mandala: number; hymn: number };
}

interface QuizProps {
  hymns: HymnData[];
  onClose: () => void;
}

const Quiz = ({ hymns, onClose }: QuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);

  // Sample quiz questions based on the Rig Veda data
  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "Who is praised as the 'chosen Priest' and 'minister of sacrifice' in the first hymn?",
      options: ["Indra", "Agni", "Varuna", "Vishnu"],
      correctAnswer: 1,
      explanation: "Agni is praised as the chosen Priest, God, minister of sacrifice in Mandala 1, Hymn 1.",
      hymnReference: { mandala: 1, hymn: 1 }
    },
    {
      id: 2,
      question: "Which deity is described as the 'conqueror' and 'winner of the light'?",
      options: ["Agni", "Indra", "Vayu", "Soma"],
      correctAnswer: 1,
      explanation: "Indra is called the conqueror and winner of the light in Mandala 2, Hymn 1.",
      hymnReference: { mandala: 2, hymn: 1 }
    },
    {
      id: 3,
      question: "What is Vayu associated with in the hymns?",
      options: ["Fire", "Water", "Wind", "Earth"],
      correctAnswer: 2,
      explanation: "Vayu is the Wind god, described as 'the cleanser, searching round about' in Mandala 4.",
      hymnReference: { mandala: 4, hymn: 1 }
    },
    {
      id: 4,
      question: "Who are the Aśvins described as in Mandala 5?",
      options: ["Lords of splendour", "Fire gods", "Water deities", "Earth spirits"],
      correctAnswer: 0,
      explanation: "The Aśvins are called 'Lords of splendour' with mighty powers in Mandala 5.",
      hymnReference: { mandala: 5, hymn: 1 }
    },
    {
      id: 5,
      question: "What is Soma referred to as in the hymns?",
      options: ["The Destroyer", "The Immortal", "The Hidden One", "The Warrior"],
      correctAnswer: 1,
      explanation: "Soma is frequently called 'the Immortal' and is described as the support of all mankind.",
      hymnReference: { mandala: 6, hymn: 1 }
    },
    {
      id: 6,
      question: "How many paces did Vishnu take to measure the earthly regions?",
      options: ["Two", "Three", "Four", "Five"],
      correctAnswer: 1,
      explanation: "Vishnu is praised for measuring out the earthly regions 'striding far as he listed in three paces'.",
      hymnReference: { mandala: 10, hymn: 1 }
    },
    {
      id: 7,
      question: "What is Rudra described as having in his physical appearance?",
      options: ["Golden armor", "Braided hair", "Silver crown", "Crystal eyes"],
      correctAnswer: 1,
      explanation: "Rudra is described as 'mighty Rudra with braided hair' in Mandala 8.",
      hymnReference: { mandala: 8, hymn: 1 }
    },
    {
      id: 8,
      question: "What does Varuna know according to the hymns?",
      options: ["The path of birds", "The secrets of fire", "The depths of earth", "The language of trees"],
      correctAnswer: 0,
      explanation: "Varuna 'knows the path of birds that fly through heaven' according to Mandala 9.",
      hymnReference: { mandala: 9, hymn: 1 }
    },
    {
      id: 9,
      question: "What element is Agni said to be born from?",
      options: ["Only fire", "Waters and stone", "Air and earth", "Light and darkness"],
      correctAnswer: 1,
      explanation: "Agni is described as brought 'to life from out the waters, from the stone' in Mandala 1, Hymn 2.",
      hymnReference: { mandala: 1, hymn: 2 }
    },
    {
      id: 10,
      question: "What quality is emphasized about the Wind's car in Mandala 7?",
      options: ["It is golden", "It never breaks or fails", "It is invisible", "It makes no sound"],
      correctAnswer: 1,
      explanation: "The Wind's car 'never breaks or fails, it goes with everlasting strength' according to Mandala 7.",
      hymnReference: { mandala: 7, hymn: 3 }
    }
  ];

  useEffect(() => {
    setUserAnswers(new Array(quizQuestions.length).fill(null));
  }, []);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = selectedAnswer;
    setUserAnswers(newUserAnswers);

    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion + 1 < quizQuestions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizComplete(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setQuizComplete(false);
    setUserAnswers(new Array(quizQuestions.length).fill(null));
  };

  const getScoreEmoji = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 90) return "🏆";
    if (percentage >= 80) return "🎉";
    if (percentage >= 70) return "🌟";
    if (percentage >= 60) return "👍";
    return "😅";
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 90) return "Vedic Scholar! Outstanding!";
    if (percentage >= 80) return "Excellent! Great knowledge!";
    if (percentage >= 70) return "Well done! Good understanding!";
    if (percentage >= 60) return "Good effort! Keep learning!";
    return "Keep exploring the Vedas!";
  };

  const progress = ((currentQuestion + (showResult ? 1 : 0)) / quizQuestions.length) * 100;

  if (quizComplete) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", damping: 20 }}
        >
          <Card className="w-full max-w-lg shadow-medium bg-gradient-card">
            <CardHeader className="text-center pb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", damping: 15 }}
                className="text-6xl mb-4"
              >
                {getScoreEmoji()}
              </motion.div>
              <CardTitle className="text-2xl font-bold text-warm-brown font-inter">
                Quiz Complete!
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(score / quizQuestions.length) * 100}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="w-full bg-secondary rounded-full h-4 mb-4 overflow-hidden"
                >
                  <div className="h-full bg-gradient-primary rounded-full shadow-glow" />
                </motion.div>
                <p className="text-3xl font-bold text-primary mb-2">
                  {score} / {quizQuestions.length}
                </p>
                <p className="text-lg text-muted-foreground font-inter">
                  {getScoreMessage()}
                </p>
              </div>

              <div className="flex gap-3 justify-center">
                <Button onClick={resetQuiz} variant="outline" className="font-inter">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                <Button onClick={onClose} className="font-inter">
                  <Trophy className="w-4 h-4 mr-2" />
                  Continue Exploring
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    );
  }

  const currentQ = quizQuestions[currentQuestion];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-medium bg-gradient-card">
          <CardHeader className="border-b border-border/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="font-inter text-warm-brown">
                    Rig Veda Quiz
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Question {currentQuestion + 1} of {quizQuestions.length}
                  </p>
                </div>
              </div>
              <Button variant="ghost" onClick={onClose} className="font-inter">
                Close
              </Button>
            </div>
            <Progress value={progress} className="h-2" />
          </CardHeader>

          <CardContent className="p-6">
            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key="question"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-xl font-merriweather text-warm-brown leading-relaxed">
                    {currentQ.question}
                  </h2>

                  <div className="space-y-3">
                    {currentQ.options.map((option, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswerSelect(index)}
                        className={`w-full p-4 text-left rounded-lg border transition-all duration-200 font-inter ${
                          selectedAnswer === index
                            ? 'border-primary bg-primary/10 text-primary shadow-soft'
                            : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                        }`}
                      >
                        <span className="font-medium mr-3">
                          {String.fromCharCode(65 + index)}.
                        </span>
                        {option}
                      </motion.button>
                    ))}
                  </div>

                  <Button
                    onClick={handleNextQuestion}
                    disabled={selectedAnswer === null}
                    className="w-full font-inter"
                    size="lg"
                  >
                    {currentQuestion + 1 === quizQuestions.length ? 'Finish Quiz' : 'Next Question'}
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                  >
                    {selectedAnswer === currentQ.correctAnswer ? (
                      <div className="text-green-600">
                        <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold font-inter">Correct!</h3>
                      </div>
                    ) : (
                      <div className="text-red-500">
                        <XCircle className="w-16 h-16 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold font-inter">Incorrect</h3>
                      </div>
                    )}
                  </motion.div>

                  <div className="bg-secondary/50 p-4 rounded-lg">
                    <p className="font-merriweather text-warm-brown leading-relaxed">
                      {currentQ.explanation}
                    </p>
                    {currentQ.hymnReference && (
                      <p className="text-sm text-muted-foreground mt-2 font-inter">
                        Reference: Mandala {currentQ.hymnReference.mandala}, Hymn {currentQ.hymnReference.hymn}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Quiz;