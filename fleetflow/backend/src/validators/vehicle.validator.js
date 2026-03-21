import { z } from 'zod';

export const createVehicleSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  license_plate: z.string().min(1, 'License plate is required'),
  max_capacity_kg: z.coerce.number().positive('Capacity must be positive')
});

export const updateVehicleSchema = z.object({
  name: z.string().min(1).optional(),
  max_capacity_kg: z.coerce.number().positive().optional()
});