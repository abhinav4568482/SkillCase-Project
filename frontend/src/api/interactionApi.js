import api from './axios';

export async function likeVideo(videoId) {
  const response = await api.post(`/videos/${videoId}/like`);
  return response.data;
}

export async function bookmarkVideo(videoId) {
  const response = await api.post(`/videos/${videoId}/bookmark`);
  return response.data;
}

export async function postComment(videoId, content) {
  const response = await api.post(`/videos/${videoId}/comment`, { content });
  return response.data.comment;
}
