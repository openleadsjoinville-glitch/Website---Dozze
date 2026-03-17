// Server-only — email notifications via SMTP (nodemailer)
import nodemailer from 'nodemailer'

function getTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT ?? '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export interface ApplicationEmailData {
  name: string
  email: string
  phone: string
  area: string
  desired_position: string
  message?: string
  geo?: string
  salary?: string
  resume_original_name?: string
  type: 'vaga' | 'banco_talentos'
}

export async function sendApplicationEmail(data: ApplicationEmailData): Promise<void> {
  const smtpConfigured =
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS

  if (!smtpConfigured) {
    console.warn('[email] SMTP not configured — skipping notification email')
    return
  }

  const to = process.env.NOTIFICATION_EMAIL || 'contato@openleads.com.br'
  const from = process.env.SMTP_FROM || process.env.SMTP_USER!

  const typeLabel = data.type === 'vaga' ? 'Vaga Específica' : 'Banco de Talentos'
  const subject = `Nova candidatura (${typeLabel}): ${data.name} — ${data.desired_position || data.area}`

  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"/><style>
  body { font-family: Arial, sans-serif; background: #f4f6f3; margin: 0; padding: 20px; }
  .card { background: #fff; border-radius: 4px; max-width: 600px; margin: 0 auto; overflow: hidden; }
  .header { background: #04161F; padding: 24px 32px; }
  .header h1 { color: #C8F135; font-size: 18px; margin: 0; }
  .header p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0 0; }
  .body { padding: 28px 32px; }
  .badge { display: inline-block; background: #C8F135; color: #04161F; font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 999px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 0.1em; }
  .field { margin-bottom: 16px; }
  .label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 3px; }
  .value { font-size: 15px; color: #04161F; font-weight: 500; }
  .divider { border: none; border-top: 1px solid #eee; margin: 20px 0; }
  .footer { background: #f4f6f3; padding: 16px 32px; font-size: 11px; color: #aaa; }
</style></head>
<body>
  <div class="card">
    <div class="header">
      <h1>Nova candidatura recebida</h1>
      <p>${typeLabel} · DOZZE</p>
    </div>
    <div class="body">
      <div class="badge">${typeLabel}</div>
      <div class="field"><div class="label">Nome</div><div class="value">${data.name}</div></div>
      <div class="field"><div class="label">E-mail</div><div class="value"><a href="mailto:${data.email}" style="color:#04161F">${data.email}</a></div></div>
      <div class="field"><div class="label">Telefone / WhatsApp</div><div class="value">${data.phone}</div></div>
      <hr class="divider"/>
      <div class="field"><div class="label">Área de interesse</div><div class="value">${data.area}</div></div>
      <div class="field"><div class="label">Cargo desejado</div><div class="value">${data.desired_position || '—'}</div></div>
      ${data.geo ? `<div class="field"><div class="label">Localização / Disponibilidade</div><div class="value">${data.geo}</div></div>` : ''}
      ${data.salary ? `<div class="field"><div class="label">Pretensão salarial</div><div class="value">${data.salary}</div></div>` : ''}
      ${data.message ? `<hr class="divider"/><div class="field"><div class="label">Mensagem</div><div class="value" style="white-space:pre-wrap;font-size:14px;font-weight:400;color:#444">${data.message}</div></div>` : ''}
      <hr class="divider"/>
      <div class="field">
        <div class="label">Currículo anexado</div>
        <div class="value">${data.resume_original_name || 'Não enviado'}</div>
      </div>
    </div>
    <div class="footer">Enviado automaticamente pelo site DOZZE · ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}</div>
  </div>
</body>
</html>`

  const transporter = getTransporter()
  await transporter.sendMail({ from, to, subject, html })
}

export interface LeadEmailData {
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message?: string
}

export async function sendLeadEmail(data: LeadEmailData): Promise<void> {
  const smtpConfigured =
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS

  if (!smtpConfigured) {
    console.warn('[email] SMTP not configured — skipping lead notification email')
    return
  }

  const to = process.env.NOTIFICATION_EMAIL || 'contato@openleads.com.br'
  const from = process.env.SMTP_FROM || process.env.SMTP_USER!
  const subject = `Novo lead: ${data.name} — ${data.subject}`

  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"/><style>
  body { font-family: Arial, sans-serif; background: #f4f6f3; margin: 0; padding: 20px; }
  .card { background: #fff; border-radius: 4px; max-width: 600px; margin: 0 auto; overflow: hidden; }
  .header { background: #04161F; padding: 24px 32px; }
  .header h1 { color: #C8F135; font-size: 18px; margin: 0; }
  .header p { color: rgba(255,255,255,0.5); font-size: 12px; margin: 4px 0 0; }
  .body { padding: 28px 32px; }
  .badge { display: inline-block; background: #C8F135; color: #04161F; font-size: 11px; font-weight: bold; padding: 3px 10px; border-radius: 999px; margin-bottom: 20px; text-transform: uppercase; letter-spacing: 0.1em; }
  .field { margin-bottom: 16px; }
  .label { font-size: 11px; color: #888; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 3px; }
  .value { font-size: 15px; color: #04161F; font-weight: 500; }
  .divider { border: none; border-top: 1px solid #eee; margin: 20px 0; }
  .footer { background: #f4f6f3; padding: 16px 32px; font-size: 11px; color: #aaa; }
</style></head>
<body>
  <div class="card">
    <div class="header">
      <h1>Novo lead recebido</h1>
      <p>Formulário de contato · DOZZE</p>
    </div>
    <div class="body">
      <div class="badge">Novo Lead</div>
      <div class="field"><div class="label">Nome</div><div class="value">${data.name}</div></div>
      <div class="field"><div class="label">E-mail</div><div class="value"><a href="mailto:${data.email}" style="color:#04161F">${data.email}</a></div></div>
      <div class="field"><div class="label">Telefone / WhatsApp</div><div class="value">${data.phone || '—'}</div></div>
      <div class="field"><div class="label">Empresa / Hotel</div><div class="value">${data.company || '—'}</div></div>
      <hr class="divider"/>
      <div class="field"><div class="label">Assunto de interesse</div><div class="value">${data.subject}</div></div>
      ${data.message ? `<hr class="divider"/><div class="field"><div class="label">Mensagem</div><div class="value" style="white-space:pre-wrap;font-size:14px;font-weight:400;color:#444">${data.message}</div></div>` : ''}
    </div>
    <div class="footer">Enviado automaticamente pelo site DOZZE · ${new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}</div>
  </div>
</body>
</html>`

  const transporter = getTransporter()
  await transporter.sendMail({ from, to, subject, html })
}
