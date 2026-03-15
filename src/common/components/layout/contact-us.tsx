// ContactUs.tsx
"use client";

import { useState } from "react";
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // hook up your API call here
  };

  return (
    <section className="py-10 lg:py-14 font-poppins">
      {/* Hero Heading */}
      <h2 className="text-center mx-auto text-3xl lg:text-5xl font-semibold text-primary leading-tight uppercase tracking-tight">
        Build Your Own Dream House Design <br /> Or Any Design Now
      </h2>

      {/* Contact Us Label */}
      <div className="flex flex-col gap-2 my-4">
        <p className="text-secondary-1 text-2xl font-semibold uppercase">
          Contact Us
        </p>
        {/* Description */}
        <p className="text-tertiary-2">
          We/our proposed design suits your dream design and would love to meet
          you for further refining of the proposal. If you have any queries at
          any stage feel free to contact us. It is always better to resolve any
          aspects to the design while it is still on paper
        </p>
      </div>

      {/* Form + Map */}
      <div className="flex flex-col lg:flex-row gap-8 justify-center">
        {/* Form */}
        <div className="flex flex-col gap-4 flex-1 max-w-lg">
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
            className="bg-secondary-1 font-bold tracking-wide text-sm uppercase rounded-full py-4 transition-colors duration-200 cursor-pointer"
          >
            Submit
          </Button>
        </div>

        {/* Map */}
        <div className="flex-1 min-h-100 rounded-2xl border border-[#d9cfc5] overflow-hidden max-w-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.693830689929!2d85.31170867536838!3d27.700489225968015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb18fcb77fd4bd%3A0x58099b1df78e8b08!2sLalitpur%2C%20Nepal!5e0!3m2!1sen!2snp!4v1709000000000!5m2!1sen!2snp"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "400px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
