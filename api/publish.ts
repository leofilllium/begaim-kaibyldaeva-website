// Vercel Serverless Function: POST /api/publish
// Verifies the single owner's credentials server-side and commits updated profileData.ts to GitHub,
// triggering an automatic Vercel redeploy.

interface ApiRequest {
  method?: string;
  body?: {
    email?: string;
    passHash?: string;
    data?: unknown;
  };
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
}

const DEFAULT_OWNER_EMAIL = 'begaimkaibyldaeva@gmail.com';
const DEFAULT_PASS_HASH = '160768f68747bb999d4b9fcc4713e083ba9bdf44693d06a4cb120cb6208e1509';
const DEFAULT_GITHUB_REPO = 'leofilllium/begaim-kaibyldaeva-website';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, passHash, data } = req.body || {};

  const expectedEmail = (process.env.VITE_OWNER_EMAIL || DEFAULT_OWNER_EMAIL).trim().toLowerCase();
  const expectedHash = (process.env.VITE_OWNER_PASS_HASH || DEFAULT_PASS_HASH).trim().toLowerCase();

  if (
    typeof email !== 'string' ||
    typeof passHash !== 'string' ||
    email.trim().toLowerCase() !== expectedEmail ||
    passHash.trim().toLowerCase() !== expectedHash
  ) {
    return res.status(401).json({ error: 'Unauthorized: single-owner credentials required.' });
  }

  if (!data || typeof data !== 'object') {
    return res.status(400).json({ error: 'Invalid website data payload.' });
  }

  const githubToken = process.env.GITHUB_TOKEN;
  const githubRepo = (process.env.GITHUB_REPO || DEFAULT_GITHUB_REPO).trim();
  const githubBranch = (process.env.GITHUB_BRANCH || 'main').trim();

  if (!githubToken) {
    return res.status(503).json({
      error:
        'Publishing is not configured yet. Add GITHUB_TOKEN in Vercel Project Settings → Environment Variables.',
    });
  }

  try {
    const filePath = 'src/data/profileData.ts';
    const apiUrl = `https://api.github.com/repos/${githubRepo}/contents/${filePath}`;
    const headers = {
      Authorization: `Bearer ${githubToken}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'begaim-website-constructor',
    };

    // 1. Fetch current profileData.ts + SHA
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(githubBranch)}`, { headers });
    if (!getRes.ok) {
      const detail = await getRes.text();
      return res.status(502).json({ error: `GitHub read failed (${getRes.status}): ${detail}` });
    }

    const existing = (await getRes.json()) as { sha: string; content: string };
    const existingSource = Buffer.from(existing.content.replace(/\n/g, ''), 'base64').toString('utf8');

    const marker = 'export const defaultProfileData: ProfileData =';
    const markerIndex = existingSource.indexOf(marker);
    if (markerIndex === -1) {
      return res.status(500).json({ error: 'Could not locate defaultProfileData in profileData.ts.' });
    }

    const headerSource = existingSource.slice(0, markerIndex);
    const nextSource = `${headerSource}${marker} ${JSON.stringify(data, null, 2)};\n`;
    const encodedContent = Buffer.from(nextSource, 'utf8').toString('base64');

    // 2. Commit and push directly to main
    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: 'Publish update from Website Constructor',
        content: encodedContent,
        sha: existing.sha,
        branch: githubBranch,
      }),
    });

    if (!putRes.ok) {
      const detail = await putRes.text();
      return res.status(502).json({ error: `GitHub commit failed (${putRes.status}): ${detail}` });
    }

    const result = (await putRes.json()) as { commit?: { sha?: string } };
    return res.status(200).json({
      ok: true,
      commitSha: result.commit?.sha?.slice(0, 7) || 'pushed',
    });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected error while publishing.',
    });
  }
}
