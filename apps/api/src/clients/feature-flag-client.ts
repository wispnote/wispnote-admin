import type { TFeatureFlag } from '../models/feature-flag-model.js';
import database from '../utils/database.js';

const FEATURE_FLAG_COLUMNS = `feature_name AS name, feature_enabled = 1 AS enabled`;

export class FeatureFlagClient {
  static async getFeatureFlags(): Promise<TFeatureFlag[]> {
    const { rows } = await database.query<TFeatureFlag>(
      `SELECT ${FEATURE_FLAG_COLUMNS} FROM feature_flag ORDER BY feature_name`
    );

    return rows;
  }

  static async updateEnabled(name: string, enabled: boolean): Promise<TFeatureFlag | undefined> {
    const { rows } = await database.query<TFeatureFlag>(
      `UPDATE feature_flag
       SET feature_enabled = $2
       WHERE feature_name = $1
       RETURNING ${FEATURE_FLAG_COLUMNS}`,
      [name, enabled ? 1 : 0]
    );

    return rows[0];
  }
}
