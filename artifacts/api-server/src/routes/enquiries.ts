import { Router, type IRouter } from "express";
import { db, enquiriesTable } from "@workspace/db";
import { z } from "zod";
import nodemailer from "nodemailer";

const router: IRouter = Router();

const enquiryBodySchema = z.object({
  source: z.string().optional().default("contact"),
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().optional(),
  location: z.string().optional(),
  serviceType: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  area: z.string().optional(),
  message: z.string().optional(),
  projectType: z.string().optional(),
  state: z.string().optional(),
});

function buildEmailHtml(data: z.infer<typeof enquiryBodySchema>): string {
  const row = (label: string, value?: string) =>
    value
      ? `<tr><td style="padding:8px 12px;color:#888;font-size:13px;width:140px;vertical-align:top">${label}</td><td style="padding:8px 12px;font-size:13px;color:#34302D">${value}</td></tr>`
      : "";

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"/></head>
<body style="margin:0;padding:0;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;background:#F5F4F2">
  <div style="max-width:560px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06)">
    <div style="background:linear-gradient(135deg,#2E2C29 0%,#3d3a35 100%);padding:32px 32px 24px">
      <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#B38B59">New Lead</p>
      <h1 style="margin:8px 0 0;font-size:22px;font-weight:300;color:#fff">Art Shade Architects</h1>
    </div>
    <div style="padding:24px 32px">
      <table style="width:100%;border-collapse:collapse">
        ${row("Source", data.source === "wizard" ? "Quote Wizard" : "Contact Form")}
        ${row("Name", data.name)}
        ${row("Phone", data.phone)}
        ${row("Email", data.email)}
        ${row("Location", [data.location, data.state].filter(Boolean).join(", "))}
        ${row("Project Type", data.projectType || data.serviceType)}
        ${row("Area", data.area)}
        ${row("Budget", data.budget)}
        ${row("Timeline", data.timeline)}
        ${row("Message", data.message)}
      </table>
    </div>
    <div style="background:#FAF9F7;border-top:1px solid #E8E5E0;padding:16px 32px;text-align:center">
      <p style="margin:0;font-size:11px;color:#B0A99F">Submitted via artshade.in · Art Shade Architects, Cuddalore</p>
    </div>
  </div>
</body>
</html>`;
}

async function sendNotificationEmail(data: z.infer<typeof enquiryBodySchema>) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFICATION_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return;

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT ? Number(SMTP_PORT) : 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const to = NOTIFICATION_EMAIL || SMTP_USER;
  const subject = `New Lead: ${data.name} – ${data.projectType || data.serviceType || "Enquiry"}`;

  await transporter.sendMail({
    from: `"Art Shade Website" <${SMTP_USER}>`,
    to,
    subject,
    html: buildEmailHtml(data),
  });
}

router.post("/enquiries", async (req, res) => {
  const parsed = enquiryBodySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request", details: parsed.error.issues });
    return;
  }

  const data = parsed.data;

  const [enquiry] = await db
    .insert(enquiriesTable)
    .values({
      source: data.source,
      name: data.name,
      phone: data.phone,
      email: data.email,
      location: data.location,
      serviceType: data.serviceType,
      budget: data.budget,
      timeline: data.timeline,
      area: data.area,
      message: data.message,
      projectType: data.projectType,
      state: data.state,
    })
    .returning();

  sendNotificationEmail(data).catch((err) => {
    req.log.warn({ err }, "Email notification failed");
  });

  res.status(201).json({ success: true, id: enquiry.id });
});

router.get("/enquiries", async (req, res) => {
  const rows = await db.select().from(enquiriesTable).orderBy(enquiriesTable.createdAt);
  res.json(rows);
});

export default router;
