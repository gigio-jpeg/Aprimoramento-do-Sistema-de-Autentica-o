'use client';
import React from 'react';

export default function Loading(){ 
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-solid border-current border-t-transparent" aria-hidden="true"></div>
      <span className="sr-only">Carregando...</span>
    </div>
  );
}
