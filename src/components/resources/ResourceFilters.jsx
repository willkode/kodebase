import React from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function ResourceFilters({ search, onSearchChange, category, onCategoryChange, categories = [] }) {
  return (
    <div className="flex flex-col md:flex-row gap-3 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title or description..."
          className="pl-9 bg-[#0d1117] border-gray-800 text-white placeholder:text-gray-500"
        />
      </div>
      <div className="w-full md:w-56">
        <Select value={category} onValueChange={onCategoryChange}>
          <SelectTrigger className="bg-[#0d1117] border-gray-800 text-white">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent className="bg-[#111827] border-gray-800 text-white">
            <SelectItem value="__all__" className="text-white">All categories</SelectItem>
            {categories.map((c) => (
              <SelectItem key={c} value={c} className="text-white">{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}