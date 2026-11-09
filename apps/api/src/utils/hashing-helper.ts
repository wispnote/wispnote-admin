import bcrypt from 'bcryptjs';

const ROUNDS = 12;

// Compared against when the email does not match, so both failure branches take the same time.
const DUMMY_HASH = '$2b$12$/XojEeaZNuuL2RqhbsmP9u3h19yPzeCVwKkug9Y5DoqRuMABJFSYC';

export class HashingHelper {
  static hashPassword(password: string): string {
    return bcrypt.hashSync(password, ROUNDS);
  }

  static async comparePassword(password: string, hash: string | null): Promise<boolean> {
    const matches = await bcrypt.compare(password, hash ?? DUMMY_HASH);
    return hash !== null && matches;
  }
}
