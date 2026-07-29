import React from 'react';
import { useRoute } from 'wouter';

export default function Settings() {
  return (
    <div className="flex flex-col min-h-full bg-background">
      <div className="bg-white px-4 sm:px-6 lg:px-8 pt-24 md:pt-10 pb-6 border-b border-border">
        <h1 className="font-display font-bold text-xl md:text-3xl mb-4">Settings</h1>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex-1 max-w-screen-xl mx-auto w-full">
        <div className="text-center text-muted-foreground py-12 max-w-md mx-auto">
          <p>Settings configuration goes here.</p>
        </div>
      </div>
    </div>
  );
}
