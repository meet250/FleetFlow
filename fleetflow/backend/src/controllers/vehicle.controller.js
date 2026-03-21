// // import * as vehicleService from '../services/vehicle.service.js';

// // export const getVehicles = async (req, res, next) => {
// //   try {
// //     const data = await vehicleService.getAllVehicles();
// //     res.json({ success: true, data });
// //   } catch (err) {
// //     next(err);
// //   }
// // };

// // export const createVehicle = async (req, res, next) => {
// //   try {
// //     const data = await vehicleService.createVehicle(req.body);
// //     res.status(201).json({ success: true, data });
// //   } catch (err) {
// //     next(err);
// //   }
// // };

// // export const updateVehicle = async (req, res, next) => {
// //   try {
// //     const data = await vehicleService.updateVehicle(req.params.id, req.body);
// //     res.json({ success: true, data });
// //   } catch (err) {
// //     next(err);
// //   }
// // };

// // export const retireVehicle = async (req, res, next) => {
// //   try {
// //     const data = await vehicleService.retireVehicle(req.params.id);
// //     res.json({ success: true, data });
// //   } catch (err) {
// //     next(err);
// //   }
// // };
// import * as vehicleService from '../services/vehicle.service.js';
// export const getVehicles = async (req, res, next) => {
//   try {
//     const data = await vehicleService.getAllVehicles();
//     res.json({ success: true, data });
//   } catch (err) {
//     next(err);
//   }
// };

// export const createVehicle = async (req, res, next) => {
//   try {
//     const data = await vehicleService.createVehicle(req.body);
//     res.status(201).json({ success: true, data });
//   } catch (err) {
//     next(err);
//   }
// };


// export const updateVehicle = async (req, res, next) => {
//   try {
//     const data = await vehicleService.updateVehicle(req.params.id, req.body);
//     res.json({ success: true, data });
//   } catch (err) {
//     next(err);
//   }
// };

// export const retireVehicle = async (req, res, next) => {
//   try {
//     const data = await vehicleService.retireVehicle(req.params.id);
//     res.json({ success: true, data }  );
//   } catch (err) {
//     next(err);
//   }
// };
import * as vehicleService from '../services/vehicle.service.js';

export const getVehicles = async (req, res, next) => {
  try {
    const data = await vehicleService.getAllVehicles();
    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

export const createVehicle = async (req, res, next) => {
  try {
    const data = await vehicleService.createVehicle(req.body);
    res.status(201).json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

export const updateVehicle = async (req, res, next) => {
  try {
    const data = await vehicleService.updateVehicle(req.params.id, req.body);
    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};

export const retireVehicle = async (req, res, next) => {
  try {
    const data = await vehicleService.retireVehicle(req.params.id);
    res.json({
      success: true,
      data
    });
  } catch (err) {
    next(err);
  }
};