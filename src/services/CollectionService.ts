import { Collection, ICollectionDocument } from '../models/Collection';
import { RequestHistory } from '../models/RequestHistory';

export class CollectionService {
  async createCollection(name: string, description?: string, userId?: string): Promise<ICollectionDocument> {
    const collection = new Collection({ name, description, userId });
    return await collection.save();
  }

  async getCollections(userId?: string): Promise<ICollectionDocument[]> {
    return await Collection.find({ userId }).populate('requests');
  }

  async getCollectionById(id: string): Promise<ICollectionDocument | null> {
    return await Collection.findById(id).populate('requests');
  }

  async addRequestToCollection(collectionId: string, requestId: string): Promise<ICollectionDocument | null> {
    return await Collection.findByIdAndUpdate(
      collectionId,
      { $addToSet: { requests: requestId } },
      { new: true }
    ).populate('requests');
  }
}
