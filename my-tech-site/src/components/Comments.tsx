'use client';

import { useState, FormEvent } from 'react';
import { comments as allComments, Comment } from '@/data/comments';

interface CommentsProps {
  articleSlug: string;
}

export default function Comments({ articleSlug }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>(
    allComments.filter((c) => c.articleSlug === articleSlug)
  );
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Simulate adding a comment
    const newComment: Comment = {
      id: Date.now(), // Use timestamp for unique ID in simulation
      articleSlug,
      author: author || 'ناشناس',
      date: new Date().toISOString().split('T')[0],
      text,
    };
    setComments([...comments, newComment]);
    setStatus('نظر شما با موفقیت ثبت شد! (شبیه‌سازی)');
    setAuthor('');
    setText('');
    setTimeout(() => setStatus(''), 5000); // Clear status after 5 seconds
  };

  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold mb-8 border-b-2 border-gray-700 pb-4">
        نظرات ({comments.length})
      </h2>

      {/* List of comments */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-gray-800 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <p className="font-bold text-lg">{comment.author}</p>
              <p className="text-sm text-gray-400 mr-4">{comment.date}</p>
            </div>
            <p className="text-gray-300">{comment.text}</p>
          </div>
        ))}
        {comments.length === 0 && <p className="text-gray-400">هنوز نظری ثبت نشده است. اولین نفر باشید!</p>}
      </div>

      {/* Form to add a new comment */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold mb-4">نظر خود را بنویسید</h3>
        <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg space-y-4">
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-gray-300 mb-1">نام (اختیاری)</label>
            <input
              type="text"
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full p-2 bg-gray-700 rounded-md"
            />
          </div>
          <div>
            <label htmlFor="comment" className="block text-sm font-medium text-gray-300 mb-1">نظر شما</label>
            <textarea
              id="comment"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
              className="w-full p-2 bg-gray-700 rounded-md"
            ></textarea>
          </div>
          <button type="submit" className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700">
            ارسال نظر
          </button>
          {status && <p className="text-green-400 mt-4">{status}</p>}
        </form>
      </div>
    </div>
  );
}
