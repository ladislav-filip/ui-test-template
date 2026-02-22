/**
 * TestDataHelper - Utility pro generovani testovacich dat
 * Pouziva se pro vytvareni random emailu, jmen, hesel, atd.
 */
export class TestDataHelper {
  /**
   * Generuje nahodny email
   * @returns napr. "test-a3f8b2@test.com"
   */
  static generateEmail(): string {
    const randomString = Math.random().toString(36).substring(2, 10);
    return `test-${randomString}@test.com`;
  }

  /**
   * Generuje nahodne heslo
   * @returns napr. "password123"
   */
  static generatePassword(): string {
    return Math.random().toString(36).substring(2, 10);
  }

  /**
   * Generuje nahodne jmeno
   * @returns napr. "John"
   */
  static generateName(): string {
    const names = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'Diana', 'Edward', 'Fiona', 'George', 'Helen'];
    return names[Math.floor(Math.random() * names.length)];
  }

  /**
   * Generuje nahodne prijmeni
   * @returns napr. "Smith"
   */
  static generateLastName(): string {
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Moore'];
    return lastNames[Math.floor(Math.random() * lastNames.length)];
  }
}
