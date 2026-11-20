import { MemberAccessStatus, type TMember } from '../models/member-model.js';
import database from '../utils/database.js';

const MEMBER_COLUMNS = `
  id,
  email,
  created_at AS "createdAt",
  email_verified_at AS "emailVerifiedAt",
  google_id IS NOT NULL AS "googleLinked",
  access_status AS "accessStatus"
`;

export class MemberClient {
  static async getMembersByAccessStatus(accessStatus: MemberAccessStatus): Promise<TMember[]> {
    const verifiedOnly = accessStatus === MemberAccessStatus.PENDING;
    const { rows } = await database.query<TMember>(
      `SELECT ${MEMBER_COLUMNS}
       FROM member
       WHERE deleted IS FALSE
         AND access_status = $1
         AND ($2::boolean IS FALSE OR email_verified_at IS NOT NULL)
       ORDER BY created_at DESC`,
      [accessStatus, verifiedOnly]
    );

    return rows;
  }

  static async updateAccessStatus(
    id: string,
    accessStatus: MemberAccessStatus
  ): Promise<TMember | undefined> {
    const { rows } = await database.query<TMember>(
      `UPDATE member
       SET access_status = $2, updated_at = now()
       WHERE id = $1 AND deleted IS FALSE
       RETURNING ${MEMBER_COLUMNS}`,
      [id, accessStatus]
    );

    return rows[0];
  }
}
