import { promises as fs } from 'fs';
import path from 'path';
import { ZodError } from 'zod';

import { defaultSettings } from './defaults';
import { parseSettings } from './schema';
import { SimulationSettings } from './types';

const SETTINGS_PATH = path.join(process.cwd(), 'data', 'settings.json');

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

function mergeWithDefaults<T>(defaults: T, overrides: unknown): T {
  if (!isPlainObject(defaults)) {
    return (overrides === undefined ? defaults : (overrides as T)) as T;
  }

  if (!isPlainObject(overrides)) {
    return defaults;
  }

  const result: Record<string, unknown> = { ...defaults };

  for (const [key, value] of Object.entries(overrides)) {
    const defaultValue = (defaults as Record<string, unknown>)[key];
    if (defaultValue === undefined) {
      result[key] = value;
      continue;
    }

    if (isPlainObject(defaultValue)) {
      result[key] = mergeWithDefaults(defaultValue, value);
      continue;
    }

    result[key] = value;
  }

  return result as T;
}

export async function loadSettings(): Promise<SimulationSettings> {
  let rawSettings: unknown;

  try {
    const fileContents = await fs.readFile(SETTINGS_PATH, 'utf-8');
    rawSettings = JSON.parse(fileContents) as unknown;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Unable to read settings file at ${SETTINGS_PATH}: ${message}`);
  }

  if (!isPlainObject(rawSettings)) {
    throw new Error(`Settings file at ${SETTINGS_PATH} must contain a JSON object.`);
  }

  const mergedSettings = mergeWithDefaults(defaultSettings, rawSettings);

  try {
    return parseSettings(mergedSettings);
  } catch (error) {
    if (error instanceof ZodError) {
      const detail = error.issues
        .map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
        .join('; ');
      throw new Error(`Invalid settings in ${SETTINGS_PATH}: ${detail}`);
    }

    throw error;
  }
}
