declare const process: { env: Record<string, string | undefined> };

interface SocraticRequestBody {
  contextType?: string;
  contextId?: string;
  contextSummary?: string;
  userPrompt?: string;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY belum terbaca di environment server. Pastikan variabel ada di .env.local (lokal) atau Vercel Environment Variables lalu Redeploy.',
    });
  }

  const body: SocraticRequestBody =
    typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

  const userPrompt = String(body.userPrompt || '').trim();
  if (!userPrompt) {
    return res.status(400).json({ error: 'Pertanyaan atau argumen wajib diisi.' });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const systemPrompt = [
    'Kamu adalah Mitra Sokratik di platform edukasi Pancasila Indonesia.',
    'Gunakan bahasa Indonesia yang jelas, ramah, mudah dipahami, dan kritis.',
    'Jangan gunakan tanda em dash.',
    `Konteks halaman: ${body.contextType || 'umum'} (${body.contextId || '-'}).`,
    `Ringkasan materi: ${body.contextSummary || '-'}`,
    'Tugasmu: analisis argumen pengguna secara adil, kaitkan dengan nilai Pancasila dan pasal UUD NRI 1945 yang relevan, lalu ajukan satu pertanyaan lanjutan yang tajam untuk mengajak berpikir.',
  ].join('\n');

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\nArgumen pengguna: ${userPrompt}` }],
          },
        ],
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text().catch(() => '');
      return res.status(502).json({
        error: `Gemini API (${model}) mengembalikan HTTP ${upstream.status}.`,
        detail: errText.slice(0, 240),
      });
    }

    const data = await upstream.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!reply) {
      return res.status(502).json({ error: 'Respons Gemini kosong.' });
    }

    return res.status(200).json({
      reply: String(reply).replace(/\s*—\s*/g, ', '),
      model,
    });
  } catch (err: any) {
    return res.status(500).json({
      error: 'Gagal menghubungi layanan Gemini.',
      detail: err?.message ? String(err.message) : undefined,
    });
  }
}
