import React from 'react';
import { 
  Search, 
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Eye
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

export default function AdminSalons() {
  const salons = [
    { id: 'S-101', name: 'Luxe Beauty Studio', owner: 'Emma Watson', city: 'San Francisco', status: 'active', revenue: '$12,450' },
    { id: 'S-102', name: 'Zen Spa & Wellness', owner: 'David Chen', city: 'New York', status: 'active', revenue: '$18,200' },
    { id: 'S-103', name: 'Urban Barbers', owner: 'Michael Smith', city: 'Chicago', status: 'pending', revenue: '$0' },
    { id: 'S-104', name: 'Glow Skin Clinic', owner: 'Sarah Johnson', city: 'Los Angeles', status: 'suspended', revenue: '$4,100' },
    { id: 'S-105', name: 'The Nail Bar', owner: 'Jessica Lee', city: 'Miami', status: 'active', revenue: '$8,900' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Salons Directory</h1>
          <p className="text-gray-500 text-sm">Manage, approve and monitor all salons on the platform.</p>
        </div>
        <Button className="bg-gray-900 text-white hover:bg-gray-800">
          Export Data
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-wrap gap-4 bg-gray-50/50">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder="Search by name, ID or owner..." 
              className="pl-9 bg-white border-gray-300"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white border-gray-300">
              <Filter size={16} className="mr-2" /> Status: All
            </Button>
            <Button variant="outline" className="bg-white border-gray-300">
              City
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Salon Info</th>
                <th className="px-6 py-4 font-semibold">Owner</th>
                <th className="px-6 py-4 font-semibold">City</th>
                <th className="px-6 py-4 font-semibold">M. Revenue</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {salons.map((salon) => (
                <tr key={salon.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{salon.name}</div>
                    <div className="text-xs text-gray-500 font-mono mt-0.5">{salon.id}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{salon.owner}</td>
                  <td className="px-6 py-4 text-gray-600">{salon.city}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{salon.revenue}</td>
                  <td className="px-6 py-4">
                    {salon.status === 'active' && <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-0">Active</Badge>}
                    {salon.status === 'pending' && <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-0">Pending</Badge>}
                    {salon.status === 'suspended' && <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-0">Suspended</Badge>}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        <DropdownMenuItem className="cursor-pointer">
                          <Eye size={14} className="mr-2" /> View Details
                        </DropdownMenuItem>
                        {salon.status === 'pending' && (
                          <DropdownMenuItem className="cursor-pointer text-emerald-600 focus:text-emerald-600">
                            <CheckCircle size={14} className="mr-2" /> Approve
                          </DropdownMenuItem>
                        )}
                        {salon.status === 'active' && (
                          <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600">
                            <XCircle size={14} className="mr-2" /> Suspend
                          </DropdownMenuItem>
                        )}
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
