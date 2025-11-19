/**
 * ReviewsTable component displays product reviews in a table format.
 */
import { useState, useEffect } from 'react';
import { fetchReviews } from '../api';
import './ReviewsTable.css';

function ReviewsTable() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const data = await fetchReviews();
      setReviews(data);
      setError(null);
    } catch (err) {
      setError('Failed to load reviews. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading reviews...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="reviews-container">
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <table className="reviews-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Product</th>
              <th>Review</th>
              <th>Timestamp</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review.id}>
                <td>{review.user_name}</td>
                <td>{review.product_name}</td>
                <td>{review.product_review}</td>
                <td>{new Date(review.created_at).toLocaleString()}</td>
                <td>{review.contact_number}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ReviewsTable;
