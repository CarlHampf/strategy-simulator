import { z } from 'zod';

import { SimulationSettings } from './types';

export const strategyPresetSchema = z.enum(['balanced', 'aggressive', 'defensive']);

export const simulationSettingsSchema = z
  .object({
    settingsVersion: z.number().int().nonnegative(),
    simulation: z.object({
      tickRate: z.number().int().positive(),
      maxTurns: z.number().int().positive(),
      randomSeed: z.number().int().nonnegative(),
    }),
    agents: z.object({
      maxAgents: z.number().int().positive(),
      defaultStrategy: strategyPresetSchema,
    }),
    environment: z.object({
      mapSize: z.number().int().positive(),
      allowWraparound: z.boolean(),
    }),
  })
  .strict();

export const parseSettings = (input: unknown): SimulationSettings => simulationSettingsSchema.parse(input);
