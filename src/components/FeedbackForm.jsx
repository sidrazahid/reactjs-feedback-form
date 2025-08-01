import { useState } from "react";

const FeedbackForm = ({ onSubmit }) => {
  const [User, setUser] = useState("");
  const [Message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!User || !Message) return alert("Please fill all fields");

    onSubmit({ User, Message });
    setUser("");
    setMessage("");
  };

  return (
    <div className="bg-purple-100 p-6 rounded-lg shadow">
      <h1 className="text-xl font-bold c text-purple-700 mb-6">Feedback Form</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={User}
          onChange={(e) => setUser(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          value={Message}
          onChange={(e) => setMessage(e.target.value)}
          rows="3"
          className="w-full p-2 border rounded"
        ></textarea>
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;