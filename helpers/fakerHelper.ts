import { Faker, faker } from '@faker-js/faker';
import { createHash } from 'crypto';

/**
 * FakerHelper - Utility pro generovani fake testovacich dat
 * Pouziva @faker-js/faker pro vytvareni realistickych testovacich dat
 */
export class FakerHelper {
  /**
   * Vrati instanci Fakeru s pozadovanou lokalizaci
   * @param locale - Jazyk/lokalizace ('cs' pro cestinu, 'pl' pro polstinu, 'en' pro anglictinu)
   * @returns Instance Fakeru s nastavenou lokalizaci
   */
  private static getFakerInstance(locale: 'cs' | 'pl' | 'en' = 'cs'): Faker {
    // Pro ceskou a polskou lokalizaci pouzivame vychozi en (cs a pl nemusi byt dostupne)
    // Faker automaticky pouzije en locale jako fallback
    return faker;
  }

  /**
   * Generuje fake data pro registraci osoby
   * @param locale - Jazyk/lokalizace ('cs' pro cestinu, 'pl' pro polstinu, 'en' pro anglictinu)
   * @returns Objekt s daty pro registraci osoby
   */
  static generatePersonData(locale: 'cs' | 'pl' | 'en' = 'cs') {
    const fakerInstance = this.getFakerInstance(locale);

    return {
      firstName: fakerInstance.person.firstName(),
      lastName: fakerInstance.person.lastName(),
      email: fakerInstance.internet.email(),
      phone: this.generatePhoneNumber(locale),
      city: fakerInstance.location.city(),
      street: fakerInstance.location.streetAddress(),
      zipCode: this.generateZipCode(locale),
      country: '1',
    };
  }

  /**
   * Generuje fake data pro firmu
   * @param locale - Jazyk/lokalizace ('cs' pro cestinu, 'pl' pro polstinu, 'en' pro anglictinu)
   * @returns Objekt s daty pro firmu
   */
  static generateCompanyData(locale: 'cs' | 'pl' | 'en' = 'cs') {
    const fakerInstance = this.getFakerInstance(locale);

    return {
      firmName: fakerInstance.company.name(),
      cin: this.generateCin(locale),
    };
  }

  /**
   * Generuje validni e-mail
   * @param firstName - Volitelne jmeno pro e-mail
   * @param lastName - Volitelne prijmeni pro e-mail
   * @returns E-mail v formatu napr. "john.doe@example.com"
   */
  static generateEmail(firstName?: string, lastName?: string): string {
    const fakerInstance = this.getFakerInstance('en');
    if (firstName && lastName) {
      return fakerInstance.internet.email({ firstName, lastName, provider: 'example.com' });
    }
    return fakerInstance.internet.email({ provider: 'example.com' });
  }

  /**
   * Generuje telefonni cislo podle lokality
   * @param locale - Jazyk/lokalizace ('cs' pro cestinu, 'pl' pro polstinu)
   * @returns Telefonni cislo ve formatu podle lokality
   */
  static generatePhoneNumber(locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    switch (locale) {
      case 'cs':
        // Generuje ceske telefonni cislo ve formatu +420 ### ### ###
        const csNumber = faker.string.numeric(9);
        return `+420 ${csNumber.slice(0, 3)} ${csNumber.slice(3, 6)} ${csNumber.slice(6)}`;
      case 'pl':
        // Generuje polske telefonni cislo ve formatu +48 ### ### ###
        const plNumber = faker.string.numeric(9);
        return `+48 ${plNumber.slice(0, 3)} ${plNumber.slice(3, 6)} ${plNumber.slice(6)}`;
      default:
        return faker.phone.number();
    }
  }

  /**
   * Generuje PSC podle lokality
   * @param locale - Jazyk/lokalizace ('cs' pro cestinu, 'pl' pro polstinu)
   * @returns PSC ve formatu podle lokality
   */
  static generateZipCode(locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    switch (locale) {
      case 'cs':
        // Ceske PSC: 5 cislic, format "120 00" nebo "12000"
        const zipCode = faker.location.zipCode('#####');
        return `${zipCode.slice(0, 3)} ${zipCode.slice(3)}`;
      case 'pl':
        // Polske PSC: 5 cislic, format "00-000"
        const plZipCode = faker.location.zipCode('#####');
        return `${plZipCode.slice(0, 2)}-${plZipCode.slice(2)}`;
      default:
        return faker.location.zipCode();
    }
  }

  /**
   * Generuje ICO (Identifikacni cislo osoby)
   * @param locale - Jazyk/lokalizace (pro jine nez 'cs' generuje obecne cislo)
   * @returns ICO jako string
   */
  static generateCin(locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    if (locale === 'cs') {
      // Ceske ICO ma 8 cislic
      return faker.string.numeric(8);
    }
    // Pro ostatni lokality generuje obecne cislo
    return faker.string.numeric(8);
  }

  /**
   * Generuje nahodne jmeno
   * @param locale - Jazyk/lokalizace
   * @returns Jmeno podle lokality
   */
  static generateFirstName(locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    const fakerInstance = this.getFakerInstance(locale);
    return fakerInstance.person.firstName();
  }

  /**
   * Generuje nahodne prijmeni
   * @param locale - Jazyk/lokalizace
   * @returns Prijmeni podle lokality
   */
  static generateLastName(locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    const fakerInstance = this.getFakerInstance(locale);
    return fakerInstance.person.lastName();
  }

  /**
   * Generuje nahodne heslo
   * @param length - Delka hesla (default 12)
   * @param includeSymbols - Zahrnout symboly (default true)
   * @returns Vygenerovane heslo
   */
  static generatePassword(length: number = 12, includeSymbols: boolean = true): string {
    return faker.internet.password({ length, memorable: false, pattern: includeSymbols ? /[\w!#$%&*]/ : /\w/ });
  }

  /**
   * Generuje nahodny text pro zpravu/komentar
   * @param sentenceCount - Pocet vet (default 3)
   * @param locale - Jazyk/lokalizace
   * @returns Vygenerovany text
   */
  static generateText(sentenceCount: number = 3, locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    const fakerInstance = this.getFakerInstance(locale);
    return fakerInstance.lorem.sentences(sentenceCount);
  }

  /**
   * Generuje nahodny predmet/zahlavi
   * @param wordCount - Pocet slov (default 5)
   * @param locale - Jazyk/lokalizace
   * @returns Vygenerovany predmet
   */
  static generateSubject(wordCount: number = 5, locale: 'cs' | 'pl' | 'en' = 'cs'): string {
    const fakerInstance = this.getFakerInstance(locale);
    return fakerInstance.lorem.words(wordCount);
  }

  /**
   * Generuje data pro kontaktni formular
   * @param locale - Jazyk/lokalizace
   * @returns Objekt s daty pro kontaktni formular
   */
  static generateContactFormData(locale: 'cs' | 'pl' | 'en' = 'cs') {
    const fakerInstance = this.getFakerInstance(locale);

    return {
      name: `${fakerInstance.person.firstName()} ${fakerInstance.person.lastName()}`,
      email: fakerInstance.internet.email(),
      phone: this.generatePhoneNumber(locale),
      subject: this.generateSubject(5, locale),
      message: this.generateText(3, locale),
    };
  }

  /**
   * Nastavi seed pro reprodukovatelne vysledky
   * @param seed - Cislo seedu
   */
  static setSeed(seed: number): void {
    faker.seed(seed);
  }

  /**
   * Generuje seriove cislo na zaklade SHA GUID
   * @param prefix - Prefix pro seriove cislo
   * @returns Seriove cislo ve formatu "prefix_SHA256hash"
   */
  static generateSerialNumber(prefix: string): string {
    const guid = faker.string.uuid();
    const hash = createHash('sha256').update(guid).digest('hex').substring(0, 16);
    return `${prefix}_${hash.toUpperCase()}`;
  }
}
