import { RequestHistory, IRequestHistoryDocument } from '../models/RequestHistory';
import { IRequestConfig, IResponseData } from '../types';

export class HistoryService {
  async saveToHistory(config: IRequestConfig, response: IResponseData, userId?: string): Promise<IRequestHistoryDocument> {
    const history = new RequestHistory({
      userId,
      config,
      response,
      createdAt: new Date()
    });
    return await history.save();
  }

  async getHistory(userId?: string, limit: number = 20): Promise<IRequestHistoryDocument[]> {
    return await RequestHistory.find({ userId })
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  async getHistoryById(id: string): Promise<IRequestHistoryDocument | null> {
    return await RequestHistory.findById(id);
  }
}
