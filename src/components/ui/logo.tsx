import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

export function Logo({ className = "", isDark = true }: LogoProps) {
  const logoUrl = isDark 
    ? "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f8d62d81-ca55-4da8-af0b-a146ceb3dc75/22_Logotipo_DOZZE-1772193055766.png?width=8000&height=8000&resize=contain"
    : "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f8d62d81-ca55-4da8-af0b-a146ceb3dc75/08_Logotipo_DOZZE-1772193679540.png?width=8000&height=8000&resize=contain";

  return (
    <div className={`flex items-center ${className}`}>
      <Image
        src={logoUrl}
        alt="DOZZE Hospitality Management"
        width={350}
        height={80}
        className="h-auto w-auto max-h-[28px] md:max-h-[36px] object-contain"
        priority
      />
    </div>
  );
}
