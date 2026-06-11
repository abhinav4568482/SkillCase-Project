import api from './axios';

export async function fetchVideos() {
  const response = await api.get('/videos');
  const videos = response.data.videos || [];

  const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';
  const backendOrigin = apiBase.replace(/\/api\/?$/i, '');

  return videos.map((v) => {
    const fp = v.file_path || '';
    if (/^https?:\/\//i.test(fp)) return v;
    return { ...v, file_path: `${backendOrigin}${fp}` };
  });
}

export async function fetchComments(videoId) {
  const response = await api.get(`/videos/${videoId}/comments`);
  return response.data.comments;
}
