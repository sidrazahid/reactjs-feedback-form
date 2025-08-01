import FeedbackItem from "./FeedbackItem";

const FeedbackList = ({ feedbacks, onVote, onDelete }) => {
  return (
    <div className="mt-6 space-y-4">
      {feedbacks.map((fb) => (
        <FeedbackItem
          key={fb.id}
          feedback={fb}
          onVote={onVote}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default FeedbackList;