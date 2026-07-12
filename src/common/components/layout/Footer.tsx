"use client";

import Image from "next/image";
import Link from "next/link";
import { footerData } from "@/common/constants/footer";

interface FooterProps {
  contactDetails?: {
    address: string;
    contact: string;
    email: string;
  };
  companyDetails?: {
    vat: string;
    bank: string;
    branch: string;
    accountNumber: string;
  };
  description?: string;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    x?: string;
  };
}

export default function Footer({
  contactDetails = footerData.contactDetails,
  companyDetails = footerData.companyDetails,
  description = footerData.description,
  socialLinks = footerData.socialLinks,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tertiary-3 text-white font-poppins full-width">
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-16 pt-14 pb-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 pb-12 border-b border-white/10">

          {/* Column 1 — Contact Details */}
          <div className="flex flex-col gap-5">
            <h4 className="font-inter font-bold text-xs tracking-widest uppercase text-[#C8A97E]">
              Contact Details
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-tertiary-4">
              <li>
                <span className="block text-[11px] uppercase tracking-wider text-tertiary-4/50 mb-0.5">
                  Address
                </span>
                {contactDetails.address}
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-wider text-tertiary-4/50 mb-0.5">
                  Phone
                </span>
                {contactDetails.contact}
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-wider text-tertiary-4/50 mb-0.5">
                  Email
                </span>
                <Link
                  href={`mailto:${contactDetails.email}`}
                  className="hover:text-[#C8A97E] transition-colors duration-150 break-all"
                >
                  {contactDetails.email}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 — Company Details */}
          <div className="flex flex-col gap-5">
            <h4 className="font-inter font-bold text-xs tracking-widest uppercase text-[#C8A97E]">
              Company Details
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-tertiary-4">
              {[
                { label: "VAT", value: companyDetails.vat },
                { label: "Bank", value: companyDetails.bank },
                { label: "Branch", value: companyDetails.branch },
                { label: "Account No.", value: companyDetails.accountNumber },
              ].map(({ label, value }) => (
                <li key={label}>
                  <span className="block text-[11px] uppercase tracking-wider text-tertiary-4/50 mb-0.5">
                    {label}
                  </span>
                  {value}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Description + Socials (full-width on sm) */}
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-1">
            {/*    <p className="text-sm text-tertiary-4/70 leading-relaxed">
              {description}
            </p>
            */}

            <div className="flex flex-col gap-3">
              <h4 className="font-inter font-bold text-xs tracking-widest uppercase text-[#C8A97E]">
                Follow Us
              </h4>
              <div className="flex items-center gap-3">
                {socialLinks.instagram && (
                  <Link
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C8A97E]/25 bg-[#C8A97E]/10 hover:bg-[#C8A97E]/20 hover:border-[#C8A97E]/50 transition-all duration-150"
                  >
                    <Image src="/IconInsta.svg" alt="Instagram" width={18} height={18} />
                  </Link>
                )}
                {socialLinks.facebook && (
                  <Link
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C8A97E]/25 bg-[#C8A97E]/10 hover:bg-[#C8A97E]/20 hover:border-[#C8A97E]/50 transition-all duration-150"
                  >
                    <Image src="/IconFacebook.svg" alt="Facebook" width={18} height={18} />
                  </Link>
                )}
                {socialLinks.tiktok && (
                  <Link
                    href={socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C8A97E]/25 bg-[#C8A97E]/10 hover:bg-[#C8A97E]/20 hover:border-[#C8A97E]/50 transition-all duration-150"
                  >
                    <Image src="/IconTiktok.svg" alt="Tiktok" width={18} height={18} />
                  </Link>
                )}

                {socialLinks.x && (
                  <Link
                    href={socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-[#C8A97E]/25 bg-[#C8A97E]/10 hover:bg-[#C8A97E]/20 hover:border-[#C8A97E]/50 transition-all duration-150"
                  >
                    <Image src="/IconX.svg" alt="Tiktok" width={18} height={18} />
                  </Link>
                )}


              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 py-5 text-[13px] text-tertiary-4/40">
          <p>© {currentYear} Standard Interior Pvt Ltd | All rights reserved.</p>
          <p>
            Designed &amp; developed by{" "}
            <Link
              href="https://vyomnix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8A97E] font-semibold hover:opacity-75 transition-opacity duration-150"
            >
              Vyomnix
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
