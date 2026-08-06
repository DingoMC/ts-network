import type { Config } from 'jest';
import { createDefaultPreset } from 'ts-jest';

const presetConfig = createDefaultPreset();

const config: Config = {
  testEnvironment: 'node',
  transform: presetConfig.transform,
};

export default config;
