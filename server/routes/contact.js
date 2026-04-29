import express from 'express'
import nodemailer from 'nodemailer'
import Message from '../models/Message.js'

const router = express.Router()

// POST /api/contact — save message + send email notification
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' })
    }

    // Save to MongoDB
    const saved = await Message.create({ name, email, subject, message })

    // Send email notification to Taraknath
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
      })
      await transporter.sendMail({
        from: `"taraknathpal.com" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        subject: `New Message from ${name}: ${subject || 'No subject'}`,
        html: `
          <h2 style="font-family:Georgia;color:#1b2a4a;">New message on taraknathpal.com</h2>
          <table style="font-family:Georgia;font-size:15px;border-collapse:collapse;width:100%;">
            <tr><td style="padding:8px;font-weight:bold;color:#1b2a4a;">From:</td><td style="padding:8px;">${name}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;color:#1b2a4a;">Email:</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px;font-weight:bold;color:#1b2a4a;">Subject:</td><td style="padding:8px;">${subject || '—'}</td></tr>
          </table>
          <div style="margin-top:20px;padding:20px;background:#f2f5fb;border-left:4px solid #1b2a4a;font-family:Georgia;font-size:15px;line-height:1.7;">
            ${message.replace(/\n/g, '<br/>')}
          </div>
          <p style="font-family:Georgia;font-size:13px;color:#888;margin-top:16px;">Sent via taraknathpal.com contact form.</p>
        `
      })
    }

    res.status(201).json({ success: true, id: saved._id })
  } catch (err) {
    console.error('Contact error:', err)
    res.status(500).json({ error: 'Server error. Please try again.' })
  }
})

// GET /api/messages — admin only: retrieve all messages
router.get('/messages', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 })
    res.json(messages)
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch messages.' })
  }
})

export default router
