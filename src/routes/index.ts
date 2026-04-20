import { Router } from 'express';
import { RequestController } from '../controllers/RequestController';
import { CollectionController } from '../controllers/CollectionController';

const router = Router();

/**
 * Request Routes
 */
router.post('/request/send', RequestController.sendRequest);
router.post('/request/save', RequestController.saveRequest);
router.get('/request/history', RequestController.getHistory);

/**
 * Collection Routes
 */
router.post('/collection', CollectionController.createCollection);
router.get('/collections', CollectionController.getCollections);
router.get('/collection/:id', CollectionController.getCollectionById);
router.put('/collection/add', CollectionController.addRequestToCollection);

export default router;
