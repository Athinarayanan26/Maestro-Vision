import { useState, useEffect } from 'react';

export const useTableFilters = (initialData, columns) => {
  const [filters, setFilters] = useState({});
  const [openPopover, setOpenPopover] = useState('');
  const [filteredData, setFilteredData] = useState(initialData);

  // Initialize filters
  useEffect(() => {
    const initialFilters = {};
    columns.forEach(column => {
      if (column.filterable) {
        initialFilters[column.key] = '';
      }
    });
    setFilters(initialFilters);
  }, [columns]);

  // Handle filter changes
  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Toggle popover
  const togglePopover = (field) => {
    setOpenPopover(openPopover === field ? '' : field);
  };

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openPopover && !event.target.closest('.popover') && !event.target.closest('.btn')) {
        setOpenPopover('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openPopover]);

  // Update filtered data when filters change
  useEffect(() => {
    const newFilteredData = Object.entries(initialData).filter(([key, value]) => {
      return Object.entries(filters).every(([filterKey, filterValue]) => {
        if (!filterValue) return true;
        const fieldValue = value[filterKey]?.toString().toLowerCase() || '';
        return fieldValue.includes(filterValue.toLowerCase());
      });
    });
    setFilteredData(Object.fromEntries(newFilteredData));
  }, [filters, initialData]);

  return {
    filters,
    openPopover,
    filteredData,
    handleFilterChange,
    togglePopover
  };
};