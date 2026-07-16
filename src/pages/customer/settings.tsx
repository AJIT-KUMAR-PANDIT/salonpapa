import React from 'react';
import { useRoute } from 'wouter';

export default function Settings() {
  return (
    <div className="flex flex-col min-h-full bg-background p-6 pt-12">
      <h1 className="font-display font-bold text-2xl mb-6">Settings</h1>
      <div className="text-center text-muted-foreground py-12">
        <p>Settings configuration goes here.</p>
      </div>
    </div>
  );
}
