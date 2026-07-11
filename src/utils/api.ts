import axios from 'axios';
import { UserQuestionnaireData, PredictionData, FullRecommendation } from '../types';

const API_BASE = 'http://localhost:8000/api/v1';

export const api = {
  async predict(data: UserQuestionnaireData): Promise<PredictionData> {
    const res = await axios.post(`${API_BASE}/predict`, data);
    return res.data;
  },
  async recommend(data: UserQuestionnaireData): Promise<FullRecommendation> {
    const res = await axios.post(`${API_BASE}/recommend`, data);
    return res.data;
  },
  async getDashboard(userId: string) {
    const res = await axios.get(`${API_BASE}/dashboard/${userId}`);
    return res.data;
  },
  async exportPdf(planId: string) {
    window.open(`${API_BASE}/export/pdf/${planId}`, '_blank');
  }
};
