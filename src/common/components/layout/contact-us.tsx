"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "../ui/button";

interface ContactFormData {
  fullName: string;
  subject: string;
  phoneNumber: string;
  description: string;
}

export default function ContactUs() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    subject: "",
    phoneNumber: "",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.subject ||
      !formData.phoneNumber ||
      !formData.description
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          fullName: formData.fullName,
          phoneNumber: formData.phoneNumber,
          subject: formData.subject,
          description: formData.description,
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
        },
      );

      alert("Your message has been sent successfully!");

      setFormData({
        fullName: "",
        subject: "",
        phoneNumber: "",
        description: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-10 lg:py-14 font-poppins px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center mx-auto text-3xl lg:text-5xl font-semibold text-primary leading-tight uppercase tracking-tight">
          Build Your Own Dream House Design
          <br />
          Or Any Design Now
        </h2>

        <div className="flex flex-col gap-2 my-4">
          <p className="text-secondary-1 text-2xl font-semibold uppercase">
            Contact Us
          </p>

          <p className="text-tertiary-2">
            We/our proposed design suits your dream design and would love to
            meet you for further refining of the proposal. If you have any
            queries at any stage feel free to contact us. It is always better to
            resolve any aspects to the design while it is still on paper.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 justify-center lg:items-stretch">
          <div className="flex flex-col gap-4 flex-1 w-full max-w-lg mx-auto">
            <input
              type="text"
              name="fullName"
              placeholder="FULL NAME"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border border-[#d9cfc5] rounded-full px-5 py-3 text-xs tracking-widest text-[#5a4a3a] placeholder:text-tertiary-2 bg-white outline-none focus:border-[#C8A97E] transition-colors duration-200"
            />

            <input
              type="text"
              name="subject"
              placeholder="SUBJECT"
              value={formData.subject}
              onChange={handleChange}
              className="w-full border border-[#d9cfc5] rounded-full px-5 py-3 text-xs tracking-widest text-[#5a4a3a] placeholder:text-tertiary-2 bg-white outline-none focus:border-[#C8A97E] transition-colors duration-200"
            />

            <input
              type="tel"
              name="phoneNumber"
              placeholder="PHONE NUMBER"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full border border-[#d9cfc5] rounded-full px-5 py-3 text-xs tracking-widest text-[#5a4a3a] placeholder:text-tertiary-2 bg-white outline-none focus:border-[#C8A97E] transition-colors duration-200"
            />

            <textarea
              name="description"
              placeholder="DESCRIPTION"
              rows={5}
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-[#d9cfc5] rounded-2xl px-5 py-4 text-xs tracking-widest text-[#5a4a3a] placeholder:text-tertiary-2 bg-white outline-none focus:border-[#C8A97E] transition-colors duration-200 resize-none"
            />

            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-secondary-1 font-bold tracking-wide text-sm uppercase rounded-full py-4 transition-colors duration-200 cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </Button>
          </div>

          <div className="flex-1 min-h-[25rem] rounded-2xl border border-[#d9cfc5] overflow-hidden w-full max-w-lg mx-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d56553.23374200949!2d85.27587890625003!3d27.63761116995254!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb17872db72b93%3A0x49d9d889b74f982!2sStandard%20Interior%20pvt.ltd!5e0!3m2!1sen!2snp!4v1783871139026!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
