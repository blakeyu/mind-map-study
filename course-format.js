// Shared course data format for chemistry.js and physics.js. Each course is
// { id, course, zh, progressKey, branches: [unit] } with English and Simplified
// Chinese side by side. Keep IDs stable: progress is stored by ID, not position.
export const unit = (id, icon, title, zh, topics) => ({ id, icon, title, zh, topics });
export const topic = (id, title, zh, keyPoints) => ({ id, title, zh, keyPoints });
export const point = (id, title, zh, answer, answerZh) => ({ id, title, zh, answer, answerZh });
