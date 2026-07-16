import React from 'react';
import { 
  Plus, 
  Search, 
  MoreHorizontal,
  Edit,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export default function DashboardServices() {
  const services = [
    { id: 1, name: 'Premium Haircut', category: 'Hair', price: 45, duration: 45, status: 'active' },
    { id: 2, name: 'Balayage Color', category: 'Hair', price: 180, duration: 180, status: 'active' },
    { id: 3, name: 'Beard Trim & Lineup', category: 'Beard', price: 25, duration: 30, status: 'active' },
    { id: 4, name: 'Deep Tissue Massage', category: 'Spa', price: 90, duration: 60, status: 'inactive' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold">Services</h1>
          <p className="text-muted-foreground text-sm">Manage your salon's service menu and pricing.</p>
        </div>
        <Button className="font-semibold shadow-md shadow-primary/20">
          <Plus size={18} className="mr-2" />
          Add Service
        </Button>
      </div>

      <div className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search services..." 
              className="pl-9 bg-muted/50 border-transparent focus-visible:ring-primary/20 rounded-xl"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground bg-muted/30 uppercase border-b border-border">
              <tr>
                <th className="px-6 py-4 font-semibold">Service Name</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Duration</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id} className="bg-white border-b border-border hover:bg-muted/10 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{service.name}</td>
                  <td className="px-6 py-4">{service.category}</td>
                  <td className="px-6 py-4 text-muted-foreground">{service.duration} mins</td>
                  <td className="px-6 py-4 font-semibold">${service.price}</td>
                  <td className="px-6 py-4">
                    <Badge variant="secondary" className={service.status === 'active' ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100' : 'bg-muted text-muted-foreground hover:bg-muted'}>
                      {service.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40 rounded-xl">
                        <DropdownMenuItem className="rounded-lg cursor-pointer">
                          <Edit size={14} className="mr-2" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg cursor-pointer text-destructive focus:text-destructive">
                          <Trash2 size={14} className="mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
