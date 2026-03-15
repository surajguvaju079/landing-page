import Link from "next/link";
import { LinkButtonProps } from "@/common/types";

export default function LinkButton({
  href,
  children,
  className = "",
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 uppercase bg-secondary-1 text-white px-4 py-3 rounded-full font-bold transition transform hover:scale-105 ${className}`}
    >
      {children}
    </Link>
  );
}
