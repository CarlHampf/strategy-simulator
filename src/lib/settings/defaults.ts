import { SimulationSettings } from './types';

export const defaultSettings: SimulationSettings = {
  settingsVersion: 1,
  simulation: {
    tickRate: 30,
    maxTurns: 500,
    randomSeed: 1337,
  },
  agents: {
    maxAgents: 4,
    defaultStrategy: 'balanced',
  },
  environment: {
    mapSize: 64,
    allowWraparound: false,
  },
};
