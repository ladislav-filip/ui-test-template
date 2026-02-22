import * as fs from 'fs';
import * as path from 'path';

export interface PageTestData {
  [language: string]: any;
}

export const loadPageData = (pageName: string): PageTestData => {
  const filePath = path.resolve(__dirname, `./${pageName}.json`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Test data file not found: ${filePath}`);
  }

  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

// Shortcuts pro bezne stranky
export const loginpageData = () => loadPageData('loginpage');
