/**
 * API service for fetching reviews from the backend.
 */
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

/**
 * Fetch all reviews from the backend API.
 * @returns {Promise<Array>} Array of review objects
 * @throws {Error} If the API request fails
 */
export async function fetchReviews() {
  try {
    const response = await axios.get(`${API_BASE}/api/reviews`);
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
}
