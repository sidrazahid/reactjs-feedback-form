import { FaThumbsUp, FaThumbsDown, FaTrash } from "react-icons/fa";

const FeedbackItem = ({ feedback, onVote, onDelete }) => {
  const { id, User, Message, likes, dislikes } = feedback;

  return (
    <div className={`p-4 border rounded shadow ${likes > dislikes ? 'bg-green-50' : dislikes > likes ? 'bg-red-50' : 'bg-white'}`}>
      <p className="text-lg font-semibold">{User}</p>
      <p className="text-gray-700">{Message}</p>
      <div className="mt-2 flex gap-4 items-center">
        <button
          onClick={() => onVote(id, 'likes')}
          className="text-green-600 font-bold flex items-center gap-1"
        >
          <FaThumbsUp /> {likes}
        </button>
        <button
          onClick={() => onVote(id, 'dislikes')}
          className="text-red-600 font-bold flex items-center gap-1"
        >
          <FaThumbsDown /> {dislikes}
        </button>
        <button
          onClick={() => onDelete(id)}
          className="text-gray-500 hover:text-red-500 ml-auto flex items-center gap-1"
        >
          <FaTrash /> Delete
        </button>
      </div>
    </div>
  );
};

export default FeedbackItem;
