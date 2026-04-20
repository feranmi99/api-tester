import { Environment, IEnvironmentDocument } from '../models/Environment';

export class EnvironmentService {
  async createEnvironment(name: string, userId?: string, variables: Record<string, string> = {}): Promise<IEnvironmentDocument> {
    const env = new Environment({ name, userId, variables });
    return await env.save();
  }

  async getEnvironments(userId?: string): Promise<IEnvironmentDocument[]> {
    return await Environment.find({ userId });
  }

  async getActiveEnvironment(userId?: string): Promise<IEnvironmentDocument | null> {
    return await Environment.findOne({ userId, isActive: true });
  }

  async setVariables(id: string, variables: Record<string, string>): Promise<IEnvironmentDocument | null> {
    return await Environment.findByIdAndUpdate(id, { variables }, { new: true });
  }

  async activateEnvironment(id: string, userId?: string): Promise<void> {
    // Deactivate others for this user
    await Environment.updateMany({ userId }, { isActive: false });
    // Activate this one
    await Environment.findByIdAndUpdate(id, { isActive: true });
  }
}
