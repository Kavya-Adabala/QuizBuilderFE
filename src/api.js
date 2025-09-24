// src/services/api.js

// ✅ Update this port to match your running backend
const API_BASE_URL = "http://localhost:9091/api/quizzes";

export async function getAllQuestions() {
  try {
    const response = await fetch(`${API_BASE_URL}/all-questions`);
    if (!response.ok) throw new Error("Network response was not ok");
    return response.json();
  } catch (err) {
    console.error("Failed to fetch all questions:", err);
    return []; // return empty array to avoid crashing
  }
}

export async function getSubjects() {
  try {
    const response = await fetch(`${API_BASE_URL}/subjects`);
    if (!response.ok) throw new Error("Network response was not ok");
    return response.json();
  } catch (err) {
    console.error("Failed to fetch subjects:", err);
    return [];
  }
}

export async function getQuizQuestions(num, subject) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/quiz/fetch-questions-for-user?numOfQuestions=${num}&subject=${subject}`
    );
    if (!response.ok) throw new Error("Network response was not ok");
    return response.json();
  } catch (err) {
    console.error("Failed to fetch quiz questions:", err);
    return [];
  }
}
