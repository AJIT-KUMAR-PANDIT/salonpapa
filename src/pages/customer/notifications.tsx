import React from 'react';

export default function Notifications() {
  return (
    <div className="flex flex-col min-h-full bg-background p-6 pt-12">
      <h1 className="font-display font-bold text-2xl mb-6">Notifications</h1>
      <div className="text-center text-muted-foreground py-12">
        <p>No new notifications.</p>
      </div>
    </div>
  );
}
