import React from 'react';
import { Search, Filter, MoreHorizontal, UserCheck, Shield, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminUsers() {
  const users = [
    { id: 'USR-01', name: 'Emily Chen', email: 'emily.chen@example.com', role: 'Customer', bookings: 12, spent: '$540', status: 'active' },
    { id: 'USR-02', name: 'Alexander Wright', email: 'alex.wright@example.com', role: 'Salon Owner', bookings: 45, spent: '$1,820', status: 'active' },
    { id: 'USR-03', name: 'Sophia Martinez', email: 'sophia.m@example.com', role: 'Customer', bookings: 3, spent: '$120', status: 'active' },
    { id: 'USR-04', name: 'Liam Johnson', email: 'liam.j@example.com', role: 'Customer', bookings: 0, spent: '$0', status: 'inactive' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-display font-bold text-gray-900">User Directory</h1>
          <p className="text-gray-500 text-sm">Manage registered customers, salon owners, and platform roles.</p>
        </div>
        <Button className="bg-gray-900 text-white hover:bg-gray-800">
          Export Users
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3 bg-gray-50/50">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder="Search user by name or email..." 
              className="pl-9 bg-white border-gray-300"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white border-gray-300">
              <Filter size={16} className="mr-2" /> Role: All
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 bg-gray-50 uppercase border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold">User Info</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Total Bookings</th>
                <th className="px-6 py-4 font-semibold">Total Spent</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((u) => (
                <tr key={u.id} className="bg-white hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{u.name}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Mail size={12}/>{u.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="outline" className="border-gray-300 font-normal">{u.role}</Badge>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{u.bookings}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{u.spent}</td>
                  <td className="px-6 py-4">
                    <Badge className={u.status === 'active' ? "bg-emerald-100 text-emerald-700 border-0" : "bg-gray-100 text-gray-600 border-0"}>
                      {u.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="cursor-pointer">
                          <UserCheck size={14} className="mr-2" /> View Account
                        </DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer">
                          <Shield size={14} className="mr-2" /> Change Role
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
