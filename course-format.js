// Shared course data format for courses/<id>/content.js. Each course is
// { id, course, progressKey, branches: [unit] } in English; translations live in
// courses/<id>/locales/. Keep IDs stable: progress is stored by ID, not position.
export const unit = (id, icon, title, topics) => ({ id, icon, title, topics });
export const topic = (id, title, keyPoints) => ({ id, title, keyPoints });
export const point = (id, title, answer) => ({ id, title, answer });
