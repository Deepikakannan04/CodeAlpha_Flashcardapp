import { useState } from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Button } from "@/components/ui/button"; import { Input } from "@/components/ui/input";

export default function FlashcardApp() { const [cards, setCards] = useState([ { question: "What is React?", answer: "A JavaScript library for building UIs" }, ]); const [index, setIndex] = useState(0); const [showAnswer, setShowAnswer] = useState(false); const [question, setQuestion] = useState(""); const [answer, setAnswer] = useState(""); const [editing, setEditing] = useState(false);

const current = cards[index];

const saveCard = () => { if (!question || !answer) return; if (editing) { const updated = [...cards]; updated[index] = { question, answer }; setCards(updated); setEditing(false); } else { setCards([...cards, { question, answer }]); setIndex(cards.length); } setQuestion(""); setAnswer(""); };

const deleteCard = () => { const updated = cards.filter((_, i) => i !== index); setCards(updated); setIndex(Math.max(0, index - 1)); };

return ( <div className="max-w-xl mx-auto p-6 space-y-4"> <h1 className="text-2xl font-bold text-center">Flashcard Quiz</h1>

{current && (
    <Card className="rounded-2xl shadow">
      <CardContent className="p-6 text-center space-y-4">
        <p className="text-lg">
          {showAnswer ? current.answer : current.question}
        </p>
        <Button onClick={() => setShowAnswer(!showAnswer)}>
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </Button>
      </CardContent>
    </Card>
  )}

  <div className="flex justify-between">
    <Button
      variant="outline"
      disabled={index === 0}
      onClick={() => {
        setIndex(index - 1);
        setShowAnswer(false);
      }}
    >
      Previous
    </Button>
    <Button
      variant="outline"
      disabled={index === cards.length - 1}
      onClick={() => {
        setIndex(index + 1);
        setShowAnswer(false);
      }}
    >
      Next
    </Button>
  </div>

  <div className="space-y-2">
    <Input
      placeholder="Question"
      value={question}
      onChange={(e) => setQuestion(e.target.value)}
    />
    <Input
      placeholder="Answer"
      value={answer}
      onChange={(e) => setAnswer(e.target.value)}
    />
    <div className="flex gap-2">
      <Button onClick={saveCard}>{editing ? "Update" : "Add"}</Button>
      {current && (
        <>
          <Button
            variant="secondary"
            onClick={() => {
              setQuestion(current.question);
              setAnswer(current.answer);
              setEditing(true);
            }}
          >
            Edit
          </Button>
          <Button variant="destructive" onClick={deleteCard}>
            Delete
          </Button>
        </>
      )}
    </div>
  </div>
</div>

); }