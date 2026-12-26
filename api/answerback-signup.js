// Answerback early-access list: one private Blob file per email (hashed name), same pattern as roadie-signup.js.
const { put } = require('@vercel/blob')
const crypto = require('node:crypto')

const EMAIL = /^[^@\s]{1,64}@[^@\s]{1,255}\.[^@\s]{2,}$/

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false })
  }
  const { email, website, lang } = req.body ?? {}
  if (website) return res.status(200).json({ ok: true }) // honeypot: bots fill the hidden field

  const clean = String(email ?? '').trim().toLowerCase()
  if (clean.length > 254 || !EMAIL.test(clean)) return res.status(400).json({ ok: false, error: 'invalid_email' })

  const id = crypto.createHash('sha256').update(clean).digest('hex').slice(0, 32)
  try {
    await put(
      `answerback/signups/${id}.json`,
      JSON.stringify({ email: clean, at: new Date().toISOString(), from: req.headers.referer ?? '', lang: String(lang ?? '').slice(0, 20) }),
      { access: 'private', contentType: 'application/json', addRandomSuffix: false },
    )
  } catch (e) {
    if (/already exists/i.test(e.message)) return res.status(200).json({ ok: true, already: true })
    console.error(e)
    return res.status(500).json({ ok: false })
  }
  return res.status(200).json({ ok: true })
}
