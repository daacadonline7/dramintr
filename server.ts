import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Email Transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  // --- API Routes ---

  // 1. Email Notifications
  app.post('/api/send-notification', async (req, res) => {
    const { email, type, reportName, amount, resetLink, scanType, date, time, location } = req.body;

    let subject = '';
    let text = '';

    switch (type) {
      case 'upload_complete':
        subject = 'Report Uploaded Successfully - Dramin Teleradiology';
        text = `Hello, your report "${reportName}" has been uploaded successfully and is now being processed by our radiologists.`;
        break;
      case 'report_ready':
        subject = 'Your Radiology Report is Ready - Dramin Teleradiology';
        text = `Hello, your radiology report for "${reportName}" is now ready for viewing in your dashboard.`;
        break;
      case 'payment_success':
        subject = 'Payment Confirmation - Dramin Teleradiology';
        text = `Hello, your payment of ${amount} for report "${reportName}" has been confirmed. Your report is now unlocked.`;
        break;
      case 'password_reset':
        subject = 'Password Reset Request - Dramin Teleradiology';
        text = `Hello, please use the following link to reset your password: ${resetLink}`;
        break;
      case 'appointment_booked':
        subject = 'Appointment Booked - Dramin Teleradiology';
        text = `Hello, your appointment for ${scanType} has been booked successfully.\n\nDetails:\nDate: ${date}\nTime: ${time}\nLocation: ${location}\nStatus: Pending Confirmation`;
        break;
      case 'appointment_confirmed':
        subject = 'Appointment Confirmed - Dramin Teleradiology';
        text = `Hello, your appointment for ${scanType} has been confirmed.\n\nDetails:\nDate: ${date}\nTime: ${time}\nLocation: ${location}\nStatus: Confirmed`;
        break;
      default:
        return res.status(400).json({ success: false, error: 'Invalid notification type' });
    }

    try {
      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('--- MOCK EMAIL SENT ---');
        console.log(`To: ${email}`);
        console.log(`Subject: ${subject}`);
        console.log(`Body: ${text}`);
        return res.json({ success: true, message: 'Mock email sent (no credentials provided)' });
      }

      await transporter.sendMail({
        from: '"Dramin Teleradiology" <no-reply@dramin.com>',
        to: email,
        subject: subject,
        text: text,
      });

      res.json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
      console.error('Email error:', error);
      res.status(500).json({ success: false, error: 'Failed to send email' });
    }
  });

  // 1b. Contact Form
  app.post('/api/contact', async (req, res) => {
    const { name, email, subject, message } = req.body;

    try {
      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        console.log('--- MOCK CONTACT FORM SUBMISSION ---');
        console.log(`From: ${name} (${email})`);
        console.log(`Subject: ${subject}`);
        console.log(`Message: ${message}`);
        return res.json({ success: true, message: 'Mock contact form submission received' });
      }

      await transporter.sendMail({
        from: `"${name}" <${email}>`,
        to: process.env.EMAIL_USER,
        subject: `Contact Form: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      });

      res.json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ success: false, error: 'Failed to send message' });
    }
  });

  // 2. Somalia Mobile Payments (ZAAD / EVC Plus / Telesom)
  app.post('/api/payments/mobile', async (req, res) => {
    const { phoneNumber, amount, service, reportId } = req.body;
    
    console.log(`Initiating ${service} payment for ${phoneNumber} - Amount: ${amount}`);

    // Mocking the payment gateway response
    // In a real scenario, you would call Waafi/Sahal/Premier API here
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mocking success for demo
      const transactionId = 'TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      
      res.json({ 
        success: true, 
        message: 'Payment request sent to your phone. Please confirm.',
        transactionId: transactionId,
        status: 'pending'
      });
    } catch (error) {
      console.error('Payment error:', error);
      res.status(500).json({ success: false, error: 'Payment failed' });
    }
  });

  // 3. Payment Webhook (Mock)
  app.post('/api/payments/webhook', async (req, res) => {
    const { transactionId, status } = req.body;
    console.log(`Webhook received: ${transactionId} is now ${status}`);
    // Here you would update the database (Firestore) to unlock the report
    res.json({ received: true });
  });

  // 4. Bulk Actions
  app.put('/api/reports/bulk-update', async (req, res) => {
    const { ids, status } = req.body;
    console.log(`Bulk updating ${ids.length} reports to status: ${status}`);
    
    // In a real app with firebase-admin:
    // const batch = db.batch();
    // ids.forEach(id => {
    //   const ref = db.collection('reports').doc(id);
    //   batch.update(ref, { status });
    // });
    // await batch.commit();

    res.json({ success: true, updatedCount: ids.length });
  });

  app.post('/api/reports/bulk-download', async (req, res) => {
    const { ids } = req.body;
    console.log(`Bulk downloading ${ids.length} reports`);

    try {
      const JSZip = (await import('jszip')).default;
      const zip = new JSZip();

      // Create dummy files for each report ID
      ids.forEach((id: string) => {
        zip.file(`Report_${id}_Summary.txt`, `Dramin Teleradiology\nBulk Export\nReport ID: ${id}\nDate: ${new Date().toISOString()}`);
      });

      const content = await zip.generateAsync({ type: 'nodebuffer' });

      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename=reports_bulk.zip');
      res.send(content);
    } catch (error) {
      console.error('Bulk download error:', error);
      res.status(500).json({ success: false, error: 'Failed to generate ZIP' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: {
          protocol: 'wss',
          clientPort: 443,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
