import FeedbackForm from './components/FeedbackForm'
import FeedbackList from './components/FeedbackList'
import { useState } from 'react'
import './App.css'

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleAddFeedback = (newFeedback) => {
    setFeedbacks((prev) => [...prev, { ...newFeedback, id: Date.now(), likes: 0, dislikes: 0 }]);
  };

  const handleVote = (id, type) => {
    setFeedbacks((prev) =>
      prev.map((fb) =>
        fb.id === id
          ? { ...fb, [type]: fb[type] + 1 }
          : fb
      )
    );
  };

  const handleDelete = (id) => {
    setFeedbacks((prev) => prev.filter((fb) => fb.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <FeedbackForm onSubmit={handleAddFeedback} />
      <FeedbackList
        feedbacks={feedbacks}
        onVote={handleVote}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App;