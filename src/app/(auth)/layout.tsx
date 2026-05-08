import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div 
      className="flex items-center justify-center min-h-[calc(100vh-4rem)] bg-cover bg-center"
      style={{ backgroundImage: "url('https://i.postimg.cc/fWxxDnSQ/a1-1715746248791.jpg')" }}
    >
      {children}
    </div>
  );
}
