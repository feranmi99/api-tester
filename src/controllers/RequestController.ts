import { Request, Response } from 'express';
import { RequestExecutorService } from '../services/RequestExecutorService';
import { HistoryService } from '../services/HistoryService';
import { EnvironmentService } from '../services/EnvironmentService';

const requestExecutor = new RequestExecutorService();
const historyService = new HistoryService();
const environmentService = new EnvironmentService();

export class RequestController {
  static async sendRequest(req: Request, res: Response) {
    try {
      const { config, environmentId, userId } = req.body;

      // Get active environment if id provided or if user has one active
      let environment: Record<string, string> = {};
      if (environmentId) {
        const envDoc = await environmentService.getEnvironments(userId); // Simplified
        const targetEnv = envDoc.find(e => e._id.toString() === environmentId);
        if (targetEnv) {
          environment = Object.fromEntries(targetEnv.variables);
        }
      } else {
        const activeEnv = await environmentService.getActiveEnvironment(userId);
        if (activeEnv) {
          environment = Object.fromEntries(activeEnv.variables);
        }
      }

      const responseData = await requestExecutor.execute(config, environment);
      const savedHistory = await historyService.saveToHistory(config, responseData, userId);

      return res.status(200).json({
        historyId: savedHistory._id,
        response: responseData
      });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async getHistory(req: Request, res: Response) {
    try {
      const { userId } = req.query;
      const history = await historyService.getHistory(userId as string);
      return res.status(200).json(history);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async saveRequest(req: Request, res: Response) {
    try {
      const { config, userId } = req.body;
      // Saving basically means adding it to history without executing, or we can have a separate "Saved" model.
      // For now, let's just save it to history with a flag or just use history as "saved" base.
      const saved = await historyService.saveToHistory(config, {
          status: 0,
          statusText: 'Saved',
          headers: {},
          body: null,
          responseTime: 0,
          size: 0
      }, userId);
      return res.status(201).json(saved);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}
