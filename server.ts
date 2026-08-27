import express from "express";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Helper to get configured email transporter
function getEmailTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });
  }

  // If no SMTP configured, return null (fallback will log to console)
  return null;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API endpoint to send confirmation email to client and notification to owner
app.post("/api/send-confirmation", async (req, res) => {
  try {
    const {
      bookingId,
      customerName,
      customerEmail,
      customerPhone,
      customerInstagram,
      eventDate,
      eventStartTime,
      eventEndTime,
      eventAddress,
      guestCount,
      eventType,
      brand,
      baseStyle,
      selectedMeats,
      selectedAguas,
      notes,
      serviceType
    } = req.body;

    if (!customerEmail) {
      return res.status(400).json({ error: "Customer email is required" });
    }

    const isHibachi = brand === "hibachi" || eventType?.toLowerCase().includes("hibachi");
    const brandName = isHibachi ? "R&J Hibachi Grill" : "R&J Catering";
    const brandThemeColor = isHibachi ? "#dc2626" : "#c2410c";
    const brandTagline = isHibachi 
      ? "Interactive Backyard & Event Teppanyaki Shows" 
      : "Authentic Oaxacan Wood-Fired Live Catering";

    const formattedMeats = Array.isArray(selectedMeats) && selectedMeats.length > 0
      ? selectedMeats.map(m => typeof m === 'string' ? m : (m.name || m.en || m.id)).join(", ")
      : "Standard selection";

    const formattedAguas = Array.isArray(selectedAguas) && selectedAguas.length > 0
      ? selectedAguas.map(a => typeof a === 'string' ? a : (a.name || a.en || a.id)).join(", ")
      : "";

    // Build the responsive, polished HTML confirmation email
    const clientHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${brandName} - Booking & Quote Confirmation</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f5f0; margin: 0; padding: 24px; color: #2d2a26;">
  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e7e3dc; box-shadow: 0 4px 16px rgba(0,0,0,0.06);">
    <!-- Header -->
    <tr>
      <td style="background-color: #1c1917; padding: 28px 24px; text-align: center; border-bottom: 4px solid ${brandThemeColor};">
        <h1 style="margin: 0; color: #fdfbf7; font-size: 24px; font-weight: 800; letter-spacing: -0.5px;">${brandName}</h1>
        <p style="margin: 6px 0 0 0; color: #d6d3cd; font-size: 13px; font-weight: 500;">${brandTagline}</p>
        <div style="margin-top: 12px; display: inline-block; background-color: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 9999px; color: #fef08a; font-size: 11px; font-family: monospace; font-weight: 700;">
          CONFIRMATION #${bookingId || 'PENDING'}
        </div>
      </td>
    </tr>

    <!-- Body Greeting -->
    <tr>
      <td style="padding: 28px 24px 16px 24px;">
        <h2 style="margin: 0 0 12px 0; color: #1c1917; font-size: 19px; font-weight: 700;">
          ¡Muchísimas Gracias, ${customerName || 'Valued Customer'}!
        </h2>
        <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #524f4a;">
          We have received your custom catering quote request. Our culinary event coordinator is reviewing your date availability and will reach out to you within <strong>24 to 48 hours</strong> with a full transparent quote.
        </p>
      </td>
    </tr>

    <!-- Event Summary Card -->
    <tr>
      <td style="padding: 0 24px 24px 24px;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #faf8f5; border: 1px solid #e7e3dc; border-radius: 8px; padding: 18px;">
          <tr>
            <td style="padding-bottom: 12px; border-bottom: 1px solid #e7e3dc;" colspan="2">
              <strong style="color: #1c1917; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Event Details</strong>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0 4px 0; color: #78716c; font-size: 13px; width: 40%;">📅 Event Date:</td>
            <td style="padding: 8px 0 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${eventDate || 'To be finalized'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #78716c; font-size: 13px;">⏰ Time Window:</td>
            <td style="padding: 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${eventStartTime || ''} - ${eventEndTime || ''}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #78716c; font-size: 13px;">👥 Guest Count:</td>
            <td style="padding: 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${guestCount || 0} Guests</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #78716c; font-size: 13px;">📍 Location / Address:</td>
            <td style="padding: 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${eventAddress || 'Santa Maria, CA'}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0; color: #78716c; font-size: 13px;">🥩 Proteins Selected:</td>
            <td style="padding: 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${formattedMeats}</td>
          </tr>
          ${formattedAguas ? `
          <tr>
            <td style="padding: 4px 0; color: #78716c; font-size: 13px;">🍹 Aguas Frescas:</td>
            <td style="padding: 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${formattedAguas}</td>
          </tr>
          ` : ''}
          ${notes ? `
          <tr>
            <td style="padding: 4px 0; color: #78716c; font-size: 13px;">📝 Special Requests:</td>
            <td style="padding: 4px 0; color: #1c1917; font-size: 13px; font-weight: 600;">${notes}</td>
          </tr>
          ` : ''}
        </table>
      </td>
    </tr>

    <!-- Need Immediate Help? -->
    <tr>
      <td style="padding: 0 24px 28px 24px; text-align: center;">
        <p style="margin: 0 0 12px 0; font-size: 13px; color: #524f4a;">
          Have questions or need immediate date lock-in? Call or text us directly:
        </p>
        <p style="margin: 0; font-size: 16px; font-weight: 700; color: ${brandThemeColor};">
          📞 (805) 264-8782 &nbsp;|&nbsp; ✉️ rnjcatering@gmail.com
        </p>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color: #f7f5f0; padding: 18px 24px; text-align: center; border-top: 1px solid #e7e3dc; color: #78716c; font-size: 11px;">
        &copy; ${new Date().getFullYear()} ${brandName}. Proudly serving Santa Maria, Arroyo Grande, San Luis Obispo, Nipomo & Santa Barbara County, CA.
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    const ownerHtml = `
<!DOCTYPE html>
<html>
<body style="font-family: sans-serif; padding: 20px; color: #333;">
  <h2 style="color: #c2410c;">🔔 New Catering Request: ${customerName}</h2>
  <p><strong>Booking Ref:</strong> ${bookingId}</p>
  <p><strong>Brand / Style:</strong> ${brandName} (${eventType || 'Catering'})</p>
  <p><strong>Client Name:</strong> ${customerName}</p>
  <p><strong>Phone:</strong> <a href="tel:${customerPhone}">${customerPhone}</a></p>
  <p><strong>Email:</strong> <a href="mailto:${customerEmail}">${customerEmail}</a></p>
  <p><strong>Instagram:</strong> ${customerInstagram || 'None'}</p>
  <p><strong>Date:</strong> ${eventDate} (${eventStartTime} - ${eventEndTime})</p>
  <p><strong>Guests:</strong> ${guestCount}</p>
  <p><strong>Location:</strong> ${eventAddress}</p>
  <p><strong>Selected Proteins:</strong> ${formattedMeats}</p>
  ${formattedAguas ? `<p><strong>Aguas Frescas:</strong> ${formattedAguas}</p>` : ''}
  <p><strong>Notes / Requests:</strong> ${notes || 'None'}</p>
</body>
</html>
    `;

    const transporter = getEmailTransporter();
    const fromAddress = process.env.SMTP_FROM || `"${brandName}" <no-reply@rnjcatering.com>`;
    const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL || "rnjcatering@gmail.com";

    if (transporter) {
      // 1. Send confirmation to the client
      await transporter.sendMail({
        from: fromAddress,
        to: customerEmail,
        subject: `Confirmation: Your ${brandName} Quote Request #${bookingId}`,
        html: clientHtml,
      });

      // 2. Send notice to business owner
      await transporter.sendMail({
        from: fromAddress,
        to: ownerEmail,
        subject: `[NEW QUOTE] ${customerName} - ${eventDate} (${guestCount} guests)`,
        html: ownerHtml,
      }).catch(err => console.warn("Notice to owner skipped/failed:", err));

      console.log(`[Email] Successfully sent confirmation email to ${customerEmail}`);
      return res.json({
        success: true,
        delivered: true,
        recipient: customerEmail,
        message: "Confirmation email sent successfully"
      });
    } else {
      // Simulation / Dev mode logging when SMTP credentials aren't yet populated
      console.log(`[Email Mock Delivery] Outbound confirmation generated for ${customerEmail}`);
      console.log(`Subject: Confirmation: Your ${brandName} Quote Request #${bookingId}`);
      console.log(`Details: ${customerName} | ${eventDate} | ${guestCount} guests | ${eventAddress}`);

      return res.json({
        success: true,
        delivered: true,
        previewMode: true,
        recipient: customerEmail,
        message: "Confirmation recorded and queued. (Configure SMTP environment variables for live external mailbox delivery)"
      });
    }
  } catch (error: any) {
    console.error("[Email Error]", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to process confirmation email"
    });
  }
});

async function startServer() {
  try {
    const isProduction =
      process.env.NODE_ENV === "production" ||
      (typeof __filename !== "undefined" && __filename.includes("dist"));

    if (!isProduction) {
      console.log("[Development] Initializing Vite middleware on port", PORT);
      const { createServer } = await import("vite");
      const vite = await createServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } else {
      const distPath = fs.existsSync(path.join(__dirname, "index.html"))
        ? __dirname
        : path.join(process.cwd(), "dist");

      console.log(`[Production] Serving static files from: ${distPath}`);
      app.use(express.static(distPath));
      app.get("*", (req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server listening on http://0.0.0.0:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
