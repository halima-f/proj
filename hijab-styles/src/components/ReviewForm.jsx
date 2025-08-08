import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function ReviewForm({ onSubmit }) {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const { currentUser } = useAuth()

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ rating, comment })
    setComment('')
    setRating(0)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h4 className="text-sm font-medium uppercase tracking-wider">ADD REVIEW</h4>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className={`text-xl ${star <= rating ? 'text-black' : 'text-gray-300'}`}
          >
            •
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full p-3 border border-gray-300 text-sm focus:outline-none focus:border-black"
        rows="3"
        placeholder="Write your review..."
        required
      />
      <button
        type="submit"
        disabled={!currentUser}
        className={`w-full py-2 text-sm border border-black ${
          !currentUser ? 'opacity-50 cursor-not-allowed' : 'hover:bg-black hover:text-white'
        }`}
      >
        {currentUser ? 'SUBMIT REVIEW' : 'LOGIN TO REVIEW'}
      </button>
    </form>
  )
}