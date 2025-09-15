import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_SERVER,
  port: Number(process.env.EMAIL_PORT),
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });

  const { fullName, email, phone, city, propertyType, bhk, purpose, budgetMin, budgetMax, timeline } = req.body;

  if (!fullName || !email || !phone || !city || !propertyType || !bhk || !purpose || !budgetMin || !budgetMax || !timeline) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    // Save to database
    const property = await prisma.property.create({
      data: { fullName, email, phone, city, propertyType, bhk, purpose, budgetMin, budgetMax, timeline },
    });

    // Send email to admin
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_USER, // Admin email
      subject: "New Property Submission",
      html: `<h3>New Property Submission</h3>
             <p><strong>Name:</strong> ${fullName}</p>
             <p><strong>Email:</strong> ${email}</p>
             <p><strong>Phone:</strong> ${phone}</p>
             <p><strong>City:</strong> ${city}</p>
             <p><strong>Property Type:</strong> ${propertyType}</p>
             <p><strong>BHK:</strong> ${bhk}</p>
             <p><strong>Purpose:</strong> ${purpose}</p>
             <p><strong>Budget:</strong> ${budgetMin} - ${budgetMax}</p>
             <p><strong>Timeline:</strong> ${timeline}</p>`,
    });

    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Property Submission Received",
      html: `<h3>Thank you, ${fullName}!</h3>
             <p>We have received your property preferences. Our team will contact you soon.</p>`,
    });

    res.status(201).json({ message: "Property submitted successfully", property });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

