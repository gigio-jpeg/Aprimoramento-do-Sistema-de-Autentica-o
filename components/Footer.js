'use client';
import React from 'react';

export default function Footer(){ 
  return (
    <footer className="bg-gray-100 dark:bg-slate-900 text-gray-700 dark:text-gray-300 p-4 mt-8">
      <div className="container mx-auto text-center">
        <small>© {new Date().getFullYear()} Meu App — Feito por você</small>
      </div>
    </footer>
  );
}
