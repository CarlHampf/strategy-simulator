export type StrategyPreset = 'balanced' | 'aggressive' | 'defensive';

export type SimulationSettings = {
  settingsVersion: number;
  simulation: {
    tickRate: number;
    maxTurns: number;
    randomSeed: number;
  };
  agents: {
    maxAgents: number;
    defaultStrategy: StrategyPreset;
  };
  environment: {
    mapSize: number;
    allowWraparound: boolean;
  };
};
