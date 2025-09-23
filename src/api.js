const API_BASE_URL = "http://localhost:9192/api/quizzes";

export async function getAllQuestions() {
  const response = await fetch(`${API_BASE_URL}/all-questions`);
  return response.json();
}

export async function getSubjects() {
  const response = await fetch(`${API_BASE_URL}/subjects`);
  return response.json();
}

export async function getQuizQuestions(num, subject) {
  const response = await fetch(
    `${API_BASE_URL}/quiz/fetch-questions-for-user?numOfQuestions=${num}&subject=${subject}`
  );
  return response.json();
}
