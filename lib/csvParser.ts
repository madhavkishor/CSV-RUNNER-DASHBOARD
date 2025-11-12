import { RunData, ValidationError } from './types';

export function parseCSV(csvText: string): { data: RunData[]; errors: ValidationError[] } {
  const errors: ValidationError[] = [];
  const data: RunData[] = [];

  const lines = csvText.trim().split('\n');

  if (lines.length === 0) {
    errors.push({ message: 'CSV file is empty' });
    return { data, errors };
  }

  // Validate headers
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const expectedHeaders = ['date', 'person', 'miles run'];
  const headerErrors = validateHeaders(headers, expectedHeaders);

  if (headerErrors.length > 0) {
    return { data, errors: headerErrors };
  }

  // Parse data rows
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = parseCSVLine(line);

    if (values.length !== 3) {
      errors.push({ 
        row: i + 1, 
        message: `Expected 3 columns but found ${values.length}` 
      });
      continue;
    }

    const [date, person, milesStr] = values;
    const rowErrors: ValidationError[] = [];

    // Validate date
    if (!date) {
      rowErrors.push({ field: 'date', message: 'Date is required' });
    } else if (!isValidDate(date)) {
      rowErrors.push({ field: 'date', message: 'Invalid date format' });
    }

    // Validate person
    if (!person) {
      rowErrors.push({ field: 'person', message: 'Person name is required' });
    }

    // Validate miles
    const miles = parseFloat(milesStr);
    if (isNaN(miles)) {
      rowErrors.push({ field: 'miles run', message: 'Miles must be a number' });
    } else if (miles < 0) {
      rowErrors.push({ field: 'miles run', message: 'Miles cannot be negative' });
    }

    if (rowErrors.length > 0) {
      errors.push(...rowErrors.map(error => ({ ...error, row: i + 1 })));
      continue;
    }

    data.push({
      date: date.trim(),
      person: person.trim(),
      miles: parseFloat(milesStr)
    });
  }

  return { data, errors };
}

function validateHeaders(headers: string[], expected: string[]): ValidationError[] {
  const errors: ValidationError[] = [];

  expected.forEach(expectedHeader => {
    if (!headers.includes(expectedHeader)) {
      errors.push({ 
        message: `Missing required column: "${expectedHeader}"` 
      });
    }
  });

  return errors;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  result.push(current);
  return result.map(field => field.trim().replace(/^"|"$/g, ''));
}

function isValidDate(dateString: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateString)) return false;

  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date.getTime());
}
