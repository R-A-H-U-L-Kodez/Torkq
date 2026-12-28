export interface DemoRequestEntry {
  id: string;
  submittedAt: string;
  fullName: string;
  company: string;
  email: string;
  deploymentModel: string;
  teamSize: string;
  selectedPlan: string;
}

export interface ConnectedSheetConfig {
  spreadsheetId: string;
  spreadsheetUrl: string;
  title: string;
  sheetTitle: string;
}

const SHEET_CONFIG_KEY = 'torkq_demo_sheet_config';
const PENDING_REQUESTS_KEY = 'torkq_demo_requests_pending';

const HEADER_ROW = [
  'Submitted At',
  'Full Name',
  'Organisation',
  'Work Email',
  'Deployment Model',
  'Organisation Size',
  'Selected Plan',
];

export class SheetsApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'SheetsApiError';
    this.status = status;
  }
}

export function loadSheetConfig(): ConnectedSheetConfig | null {
  try {
    const raw = window.localStorage.getItem(SHEET_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConnectedSheetConfig>;
    if (!parsed.spreadsheetId || !parsed.spreadsheetUrl || !parsed.sheetTitle) return null;
    return {
      spreadsheetId: parsed.spreadsheetId,
      spreadsheetUrl: parsed.spreadsheetUrl,
      title: parsed.title || 'Torkq Demo Requests',
      sheetTitle: parsed.sheetTitle,
    };
  } catch {
    return null;
  }
}

export function saveSheetConfig(config: ConnectedSheetConfig | null): void {
  try {
    if (!config) {
      window.localStorage.removeItem(SHEET_CONFIG_KEY);
      return;
    }
    window.localStorage.setItem(SHEET_CONFIG_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

export function loadPendingRequests(): DemoRequestEntry[] {
  try {
    const raw = window.localStorage.getItem(PENDING_REQUESTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DemoRequestEntry[]) : [];
  } catch {
    return [];
  }
}

export function savePendingRequests(entries: DemoRequestEntry[]): void {
  try {
    if (entries.length === 0) {
      window.localStorage.removeItem(PENDING_REQUESTS_KEY);
      return;
    }
    window.localStorage.setItem(PENDING_REQUESTS_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

export function enqueuePendingRequest(entry: DemoRequestEntry): void {
  const existing = loadPendingRequests();
  savePendingRequests([entry, ...existing]);
}

export function extractSpreadsheetId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (match?.[1]) return match[1];
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) return trimmed;
  return null;
}

function escapeSheetTitle(sheetTitle: string): string {
  return `'${sheetTitle.replace(/'/g, "''")}'`;
}

async function parseError(res: Response, fallback: string): Promise<SheetsApiError> {
  let message = fallback;
  try {
    const data = await res.json();
    if (data?.error?.message) {
      message = data.error.message;
    }
  } catch {
    // Keep fallback message.
  }
  return new SheetsApiError(message, res.status);
}

export async function createDemoSheet(accessToken: string): Promise<ConnectedSheetConfig> {
  const sheetTitle = 'Demo Requests';
  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: 'Torkq Demo Requests',
      },
      sheets: [
        {
          properties: {
            title: sheetTitle,
            gridProperties: {
              frozenRowCount: 1,
            },
          },
        },
      ],
    }),
  });

  if (!createRes.ok) {
    throw await parseError(createRes, 'Could not create Google Sheet.');
  }

  const created = await createRes.json();
  const spreadsheetId: string = created.spreadsheetId;
  const spreadsheetUrl: string = created.spreadsheetUrl;
  const firstSheet = created.sheets?.[0]?.properties;
  const actualSheetTitle: string = firstSheet?.title || sheetTitle;
  const sheetId: number = firstSheet?.sheetId ?? 0;

  // Populate header row.
  const headerRange = encodeURIComponent(`${escapeSheetTitle(actualSheetTitle)}!A1:G1`);
  const headerRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${headerRange}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: [HEADER_ROW] }),
    }
  );

  if (!headerRes.ok) {
    throw await parseError(headerRes, 'Sheet was created, but writing headers failed.');
  }

  // Format header row with Torkq forest green fill and white bold text (best-effort).
  try {
    await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}:batchUpdate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        requests: [
          {
            repeatCell: {
              range: {
                sheetId,
                startRowIndex: 0,
                endRowIndex: 1,
                startColumnIndex: 0,
                endColumnIndex: HEADER_ROW.length,
              },
              cell: {
                userEnteredFormat: {
                  backgroundColor: { red: 0.02, green: 0.12, blue: 0.09 },
                  textFormat: {
                    foregroundColor: { red: 1, green: 1, blue: 1 },
                    bold: true,
                  },
                },
              },
              fields: 'userEnteredFormat(backgroundColor,textFormat)',
            },
          },
          {
            autoResizeDimensions: {
              dimensions: {
                sheetId,
                dimension: 'COLUMNS',
                startIndex: 0,
                endIndex: HEADER_ROW.length,
              },
            },
          },
        ],
      }),
    });
  } catch {
    // Non-fatal formatting failure.
  }

  const config: ConnectedSheetConfig = {
    spreadsheetId,
    spreadsheetUrl,
    title: created.properties?.title || 'Torkq Demo Requests',
    sheetTitle: actualSheetTitle,
  };
  saveSheetConfig(config);
  return config;
}

export async function fetchSheetConfig(
  accessToken: string,
  spreadsheetId: string
): Promise<ConnectedSheetConfig> {
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=spreadsheetId,properties.title,spreadsheetUrl,sheets.properties(title,sheetId)`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!res.ok) {
    throw await parseError(res, 'Could not access that Google Sheet.');
  }

  const data = await res.json();
  const firstSheetTitle = data.sheets?.[0]?.properties?.title;
  if (!firstSheetTitle) {
    throw new SheetsApiError('The selected spreadsheet has no sheet tabs.', 400);
  }

  const config: ConnectedSheetConfig = {
    spreadsheetId: data.spreadsheetId,
    spreadsheetUrl:
      data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}/edit`,
    title: data.properties?.title || 'Connected Sheet',
    sheetTitle: firstSheetTitle,
  };
  saveSheetConfig(config);
  return config;
}

export async function ensureHeaderRow(
  accessToken: string,
  config: ConnectedSheetConfig
): Promise<void> {
  const range = encodeURIComponent(`${escapeSheetTitle(config.sheetTitle)}!A1:G1`);
  const readRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${range}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!readRes.ok) {
    throw await parseError(readRes, 'Could not verify sheet headers.');
  }
  const data = await readRes.json();
  const firstRow = data.values?.[0];
  if (Array.isArray(firstRow) && firstRow.length > 0) return;

  const putRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${range}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: [HEADER_ROW] }),
    }
  );
  if (!putRes.ok) {
    throw await parseError(putRes, 'Could not write sheet header row.');
  }
}

export async function appendDemoRequests(
  accessToken: string,
  config: ConnectedSheetConfig,
  entries: DemoRequestEntry[]
): Promise<void> {
  if (entries.length === 0) return;
  const range = encodeURIComponent(`${escapeSheetTitle(config.sheetTitle)}!A:G`);
  const rows = entries.map((entry) => [
    entry.submittedAt,
    entry.fullName,
    entry.company || '—',
    entry.email,
    entry.deploymentModel,
    entry.teamSize,
    entry.selectedPlan || '—',
  ]);

  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: rows }),
    }
  );

  if (!res.ok) {
    throw await parseError(res, 'Could not save demo request to Google Sheets.');
  }
}

export async function readDemoRequests(
  accessToken: string,
  config: ConnectedSheetConfig
): Promise<DemoRequestEntry[]> {
  const range = encodeURIComponent(`${escapeSheetTitle(config.sheetTitle)}!A2:G`);
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${range}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (!res.ok) {
    throw await parseError(res, 'Could not read rows from Google Sheets.');
  }

  const data = await res.json();
  const rows: string[][] = Array.isArray(data.values) ? data.values : [];
  return rows
    .filter((row) => row.some((cell) => Boolean(String(cell || '').trim())))
    .map((row, idx) => ({
      id: `sheet-row-${idx + 2}`,
      submittedAt: row[0] || '—',
      fullName: row[1] || '—',
      company: row[2] || '—',
      email: row[3] || '—',
      deploymentModel: row[4] || '—',
      teamSize: row[5] || '—',
      selectedPlan: row[6] || '—',
    }))
    .reverse();
}
