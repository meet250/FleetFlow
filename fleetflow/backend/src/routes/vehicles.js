
// import express from 'express';
// import * as controller from '../controllers/vehicle.controller.js';

// const router = express.Router();

// router.get('/', controller.getVehicles);
// router.post('/', controller.createVehicle);
// router.patch('/:id', controller.updateVehicle);
// router.patch('/:id/retire', controller.retireVehicle);

// export default router;

// import express from 'express';
// import * as controller from '../controllers/vehicle.controller.js';
// import { validate } from '../middleware/validate.js';
// import {
//   createVehicleSchema,
//   updateVehicleSchema
// } from '../validators/vehicle.validator.js';

// const router = express.Router();

// router.get('/', controller.getVehicles);

// router.post(
//   '/',
//   validate(createVehicleSchema),
//   controller.createVehicle
// );

// router.patch(
//   '/:id',
//   validate(updateVehicleSchema),
//   controller.updateVehicle
// );

// router.patch('/:id/retire', controller.retireVehicle);

// export default router;
import express from 'express';
import * as controller from '../controllers/vehicle.controller.js';
import { validate } from '../middleware/validate.js';
import {
  createVehicleSchema,
  updateVehicleSchema
} from '../validators/vehicle.validator.js';

const router = express.Router();

router.get('/', controller.getVehicles);

router.post(
  '/',
  validate(createVehicleSchema),
  controller.createVehicle
);

router.patch(
  '/:id',
  validate(updateVehicleSchema),
  controller.updateVehicle
);

router.patch('/:id/retire', controller.retireVehicle);

export default router;