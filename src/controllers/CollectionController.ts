import { Request, Response } from 'express';
import { CollectionService } from '../services/CollectionService';

const collectionService = new CollectionService();

export class CollectionController {
  static async createCollection(req: Request, res: Response) {
    try {
      const { name, description, userId } = req.body;
      const collection = await collectionService.createCollection(name, description, userId);
      return res.status(201).json(collection);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async getCollections(req: Request, res: Response) {
    try {
      const { userId } = req.query;
      const collections = await collectionService.getCollections(userId as string);
      return res.status(200).json(collections);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async getCollectionById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const collection = await collectionService.getCollectionById(id);
      if (!collection) return res.status(404).json({ error: 'Collection not found' });
      return res.status(200).json(collection);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }

  static async addRequestToCollection(req: Request, res: Response) {
    try {
      const { collectionId, requestId } = req.body;
      const updated = await collectionService.addRequestToCollection(collectionId, requestId);
      return res.status(200).json(updated);
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  }
}
