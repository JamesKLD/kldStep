import React, { useState, useEffect, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Card } from '@/Components/ui/card';
import { Input } from '@/Components/ui/input';
import { Button } from '@/Components/ui/button';
import {
  Search,
  Filter,
  Download,
  Activity,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';

// Badge component
function Badge({ children, className = '' }) {
  return (
    <span className={['inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium', className].join(' ')}>
      {children}
    </span>
  );
}

// Select component
function Select({ value, onValueChange, children, className = '' }) {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={['w-full px-3 py-2 border border-gray-200 rounded-xl bg-white', className].join(' ')}
    >
      {children}
    </select>
  );
}

function SelectItem({ value, children }) {
  return <option value={value}>{children}</option>;
}

// Table components
function Table({ children }) {
  return (
    <table className="w-full border-collapse">
      {children}
    </table>
  );
}

function TableHeader({ children }) {
  return <thead>{children}</thead>;
}

function TableBody({ children }) {
  return <tbody>{children}</tbody>;
}

function TableRow({ children, className = '' }) {
  return <tr className={['border-b border-gray-200', className].join(' ')}>{children}</tr>;
}

function TableHead({ children }) {
  return <th className="text-left py-3 px-4 font-semibold text-gray-900">{children}</th>;
}

function TableCell({ children, className = '' }) {
  return <td className={['py-3 px-4 text-sm', className].join(' ')}>{children}</td>;
}

// Pagination component
function Pagination({ 
  currentPage, 
  totalPages, 
  onPageChange,
  totalItems,
  itemsPerPage,
  startIndex,
  endIndex,
  onItemsPerPageChange 
}) {
  // Generate page numbers to display with ellipsis
  const getPageNumbers = () => {
    const delta = 2; // Number of pages to show on each side of current page
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - delta && i <= currentPage + delta)) {
        range.push(i);
      }
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) {
          rangeWithDots.push(l + 1);
        } else if (i - l !== 1) {
          rangeWithDots.push('...');
        }
      }
      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-[20px] border-0 shadow-sm bg-white">
      {/* Items info */}
      <p className="text-sm text-gray-600 order-2 sm:order-1">
        Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
        <span className="font-medium">{Math.min(endIndex, totalItems)}</span> of{' '}
        <span className="font-medium">{totalItems}</span> results
      </p>

      {/* Page navigation */}
      <div className="flex items-center gap-2 order-1 sm:order-2">
        {/* First page button */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="First page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        {/* Previous button */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Page numbers - hidden on mobile */}
        <div className="hidden sm:flex items-center gap-1">
          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' ? onPageChange(page) : null}
              className={`min-w-[32px] h-8 rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? 'bg-blue-600 text-white'
                  : page === '...'
                  ? 'cursor-default text-gray-400'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              disabled={page === '...'}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Mobile page indicator */}
        <span className="sm:hidden text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </span>

        {/* Next button */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Last page button */}
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Last page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>

      {/* Items per page selector */}
      <div className="flex items-center gap-2 order-3">
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(parseInt(e.target.value))}
          className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value={5}>5 per page</option>
          <option value={10}>10 per page</option>
          <option value={20}>20 per page</option>
          <option value={50}>50 per page</option>
        </select>
      </div>
    </div>
  );
}

const mockLogs = [
  {
    id: 1,
    timestamp: '2024-11-20 14:35:22',
    user: 'Sarah Chen',
    role: 'CSG Officer',
    action: 'Created project "Mental Health Awareness Week"',
    module: 'Project',
    status: 'Success',
    ipAddress: '192.168.1.105'
  },
  {
    id: 2,
    timestamp: '2024-11-20 14:28:15',
    user: 'Admin User',
    role: 'Admin',
    action: 'Approved ledger entry TXN-2024-003',
    module: 'Ledger',
    status: 'Success',
    ipAddress: '192.168.1.100'
  },
  {
    id: 3,
    timestamp: '2024-11-20 14:20:45',
    user: 'Michael Torres',
    role: 'CSG Officer',
    action: 'Uploaded proof document PROOF-004',
    module: 'Proof',
    status: 'Success',
    ipAddress: '192.168.1.108'
  },
  {
    id: 4,
    timestamp: '2024-11-20 14:15:30',
    user: 'Emma Johnson',
    role: 'Student',
    action: 'Rated project "Community Outreach Program"',
    module: 'Project',
    status: 'Success',
    ipAddress: '192.168.1.110'
  },
  {
    id: 5,
    timestamp: '2024-11-20 14:10:22',
    user: 'John Doe',
    role: 'Student',
    action: 'Submitted proof for "Sports Fest"',
    module: 'Proof',
    status: 'Pending',
    ipAddress: '192.168.1.115'
  },
  {
    id: 6,
    timestamp: '2024-11-20 14:05:45',
    user: 'Maria Garcia',
    role: 'CSG Officer',
    action: 'Approved meeting request',
    module: 'Meeting',
    status: 'Success',
    ipAddress: '192.168.1.120'
  },
  {
    id: 7,
    timestamp: '2024-11-20 13:55:12',
    user: 'David Kim',
    role: 'Admin',
    action: 'Updated system settings',
    module: 'System',
    status: 'Success',
    ipAddress: '192.168.1.125'
  },
  {
    id: 8,
    timestamp: '2024-11-20 13:45:33',
    user: 'Lisa Wang',
    role: 'Student',
    action: 'Attempted to access restricted area',
    module: 'Security',
    status: 'Failed',
    ipAddress: '192.168.1.130'
  },
  {
    id: 9,
    timestamp: '2024-11-20 13:30:18',
    user: 'James Wilson',
    role: 'CSG Officer',
    action: 'Generated monthly report',
    module: 'Reports',
    status: 'Success',
    ipAddress: '192.168.1.135'
  },
  {
    id: 10,
    timestamp: '2024-11-20 13:20:05',
    user: 'Anna Martinez',
    role: 'Student',
    action: 'Created new project proposal',
    module: 'Project',
    status: 'Pending',
    ipAddress: '192.168.1.140'
  },
  {
    id: 11,
    timestamp: '2024-11-20 13:10:42',
    user: 'Robert Taylor',
    role: 'Admin',
    action: 'Deleted old user account',
    module: 'User',
    status: 'Warning',
    ipAddress: '192.168.1.145'
  },
  {
    id: 12,
    timestamp: '2024-11-20 12:55:27',
    user: 'Patricia Brown',
    role: 'CSG Officer',
    action: 'Updated ledger entry',
    module: 'Ledger',
    status: 'Success',
    ipAddress: '192.168.1.150'
  },
  {
    id: 13,
    timestamp: '2024-11-20 12:40:14',
    user: 'Michael Lee',
    role: 'Student',
    action: 'Downloaded project files',
    module: 'Project',
    status: 'Success',
    ipAddress: '192.168.1.155'
  },
  {
    id: 14,
    timestamp: '2024-11-20 12:25:58',
    user: 'Jennifer Adams',
    role: 'CSG Officer',
    action: 'Rejected proof document',
    module: 'Proof',
    status: 'Warning',
    ipAddress: '192.168.1.160'
  },
  {
    id: 15,
    timestamp: '2024-11-20 12:10:36',
    user: 'Thomas Clark',
    role: 'Admin',
    action: 'Modified user permissions',
    module: 'User',
    status: 'Success',
    ipAddress: '192.168.1.165'
  }
];

export function SystemLogsPage() {
  const [logs] = useState(mockLogs);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModule, setFilterModule] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filter logs based on search and filters
  const filteredLogs = useMemo(() => {
    return logs.filter(log => {
      const matchesSearch = searchQuery === '' || 
        log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.ipAddress.includes(searchQuery);
      
      const matchesModule = filterModule === 'all' || log.module === filterModule;
      const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
      const matchesRole = filterRole === 'all' || log.role === filterRole;
      
      return matchesSearch && matchesModule && matchesStatus && matchesRole;
    });
  }, [logs, searchQuery, filterModule, filterStatus, filterRole]);

  // Calculate pagination values
  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedLogs = filteredLogs.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterModule, filterStatus, filterRole, itemsPerPage]);

  // Handle page change
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // Scroll to top of table
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle items per page change
  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Success':
        return 'bg-green-100 text-green-700';
      case 'Failed':
        return 'bg-red-100 text-red-700';
      case 'Warning':
        return 'bg-yellow-100 text-yellow-700';
      case 'Pending':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Success':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'Failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'Warning':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'Pending':
        return <Clock className="w-4 h-4 text-blue-600" />;
      default:
        return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'bg-purple-100 text-purple-700';
      case 'CSG Officer':
        return 'bg-blue-100 text-blue-700';
      case 'Student':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  // Calculate stats
  const stats = useMemo(() => {
    return {
      total: filteredLogs.length,
      success: filteredLogs.filter(l => l.status === 'Success').length,
      failed: filteredLogs.filter(l => l.status === 'Failed').length,
      warning: filteredLogs.filter(l => l.status === 'Warning').length,
      pending: filteredLogs.filter(l => l.status === 'Pending').length
    };
  }, [filteredLogs]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">System Logs</h1>
          <p className="text-gray-500">Monitor all system activities and user actions</p>
        </div>
        <Button variant="outline" className="rounded-xl">
          <Download className="w-4 h-4 mr-2" />
          Export Logs
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="rounded-[20px] p-4 border-0 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Logs</p>
              <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
            </div>
            <Activity className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="rounded-[20px] p-4 border-0 shadow-sm bg-green-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700">Success</p>
              <p className="text-2xl font-semibold text-green-900">{stats.success}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="rounded-[20px] p-4 border-0 shadow-sm bg-yellow-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-700">Warnings</p>
              <p className="text-2xl font-semibold text-yellow-900">{stats.warning}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="rounded-[20px] p-4 border-0 shadow-sm bg-red-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-700">Failed</p>
              <p className="text-2xl font-semibold text-red-900">{stats.failed}</p>
            </div>
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
        </Card>

        <Card className="rounded-[20px] p-4 border-0 shadow-sm bg-blue-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700">Pending</p>
              <p className="text-2xl font-semibold text-blue-900">{stats.pending}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="rounded-[20px] border-0 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="font-semibold text-gray-900">Filters</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by user, action, or IP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Module Filter */}
          <Select value={filterModule} onValueChange={setFilterModule}>
            <SelectItem value="all">All Modules</SelectItem>
            <SelectItem value="Project">Project</SelectItem>
            <SelectItem value="Ledger">Ledger</SelectItem>
            <SelectItem value="Proof">Proof</SelectItem>
            <SelectItem value="Meeting">Meeting</SelectItem>
            <SelectItem value="User">User</SelectItem>
            <SelectItem value="System">System</SelectItem>
            <SelectItem value="Security">Security</SelectItem>
            <SelectItem value="Reports">Reports</SelectItem>
          </Select>

          {/* Status Filter */}
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Success">Success</SelectItem>
            <SelectItem value="Warning">Warning</SelectItem>
            <SelectItem value="Failed">Failed</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
          </Select>

          {/* Role Filter */}
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="Admin">Admin</SelectItem>
            <SelectItem value="CSG Officer">CSG Officer</SelectItem>
            <SelectItem value="Student">Student</SelectItem>
          </Select>
        </div>
      </Card>

      {/* Logs Table - Desktop */}
      <Card className="rounded-[20px] border-0 shadow-sm p-6 hidden md:block">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-50">
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Module</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLogs.map((log) => (
                <TableRow key={log.id} className="hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      {log.timestamp}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-gray-900">{log.user}</TableCell>
                  <TableCell>
                    <Badge className={getRoleBadgeColor(log.role)}>
                      {log.role}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-md">
                    <p className="text-sm text-gray-900">{log.action}</p>
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-gray-100 text-gray-700">
                      {log.module}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(log.status)}
                      <Badge className={getStatusColor(log.status)}>
                        {log.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {log.ipAddress}
                    </code>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Logs Cards - Mobile */}
      <div className="md:hidden space-y-4">
        {paginatedLogs.map((log) => (
          <Card key={log.id} className="rounded-[20px] border-0 shadow-sm p-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(log.status)}
                  <Badge className={getStatusColor(log.status)}>
                    {log.status}
                  </Badge>
                </div>
                <Badge className={getRoleBadgeColor(log.role)}>
                  {log.role}
                </Badge>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-900">{log.user}</p>
                <p className="text-sm text-gray-600 mt-1">{log.action}</p>
              </div>

              <div className="flex items-center justify-between text-xs">
                <Badge className="bg-gray-100 text-gray-700">
                  {log.module}
                </Badge>
                <code className="text-gray-600">{log.ipAddress}</code>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500 pt-2 border-t border-gray-100">
                <Clock className="w-3 h-3" />
                {log.timestamp}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pagination */}
        {totalPages > 1 && (
              <div className="flex items-center justify-between p-4 rounded-[20px] border-0 shadow-sm bg-white">
                <p className="text-sm text-gray-600">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredLogs.length)} of {filteredLogs.length} logs
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 text-sm"
                  >
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                          currentPage === page
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 text-sm"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}

      {/* Empty State */}
      {filteredLogs.length === 0 && (
        <Card className="rounded-[20px] border-0 shadow-sm p-12 text-center">
          <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No logs found</h3>
          <p className="text-gray-600">Try adjusting your search or filters</p>
        </Card>
      )}
    </div>
  );
}

export default function AdviserSystemLogsPage() {
  return (
    <AuthenticatedLayout>
      <Head title="System Logs" />
      <div className="py-8 px-4 lg:px-0 md:px-0">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <SystemLogsPage />
        </div>
      </div>
    </AuthenticatedLayout>
  );
}