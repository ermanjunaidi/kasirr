'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Calendar, TrendingUp, DollarSign, ShoppingBag, Download } from 'lucide-react';
import { toast } from 'sonner';

interface Transaction {
  id: number;
  transactionNumber: string;
  date: string;
  cashier: string;
  customer?: string;
  items: number;
  total: number;
  paymentMethod: string;
  status: string;
}

export default function Reports() {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [transactions] = useState<Transaction[]>([
    { id: 1, transactionNumber: 'TRX1704062400001', date: '2024-01-15', cashier: 'Admin', customer: 'John Doe', items: 3, total: 58000, paymentMethod: 'cash', status: 'completed' },
    { id: 2, transactionNumber: 'TRX1704062400002', date: '2024-01-15', cashier: 'Admin', customer: '-', items: 2, total: 38000, paymentMethod: 'qris', status: 'completed' },
    { id: 3, transactionNumber: 'TRX1704062400003', date: '2024-01-15', cashier: 'Kasir1', customer: 'Jane Smith', items: 5, total: 125000, paymentMethod: 'transfer', status: 'completed' },
    { id: 4, transactionNumber: 'TRX1704062400004', date: '2024-01-15', cashier: 'Admin', customer: '-', items: 1, total: 15000, paymentMethod: 'cash', status: 'cancelled' },
    { id: 5, transactionNumber: 'TRX1704062400005', date: '2024-01-14', cashier: 'Kasir1', customer: 'Ahmad Fauzi', items: 4, total: 82000, paymentMethod: 'card', status: 'completed' },
  ]);

  const handleExport = (format: 'excel' | 'pdf') => {
    toast.success(`Laporan akan di-export dalam format ${format.toUpperCase()}`);
    // TODO: Implement actual export functionality
  };

  const stats = {
    totalRevenue: 226000,
    totalTransactions: 4,
    averageTransaction: 56500,
    totalItems: 15,
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Pendapatan</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              Rp{stats.totalRevenue.toLocaleString('id-ID')}
            </div>
            <p className="text-xs text-slate-500">Periode hari ini</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Transaksi</CardTitle>
            <ShoppingBag className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.totalTransactions}</div>
            <p className="text-xs text-slate-500">Transaksi berhasil</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Rata-rata Transaksi</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              Rp{stats.averageTransaction.toLocaleString('id-ID')}
            </div>
            <p className="text-xs text-slate-500">Per transaksi</p>
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Item</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.totalItems}</div>
            <p className="text-xs text-slate-500">Item terjual</p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Laporan Penjualan</CardTitle>
            <div className="flex gap-2">
              <Select value={period} onValueChange={(value) => setPeriod(value as any)}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Pilih periode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Harian</SelectItem>
                  <SelectItem value="weekly">Mingguan</SelectItem>
                  <SelectItem value="monthly">Bulanan</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" onClick={() => handleExport('excel')} className="gap-2">
                <Download className="h-4 w-4" />
                Excel
              </Button>
              <Button variant="outline" onClick={() => handleExport('pdf')} className="gap-2">
                <Download className="h-4 w-4" />
                PDF
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>No. Transaksi</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Kasir</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Metode Bayar</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.transactionNumber}</TableCell>
                  <TableCell>{new Date(transaction.date).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell>{transaction.cashier}</TableCell>
                  <TableCell>{transaction.customer || '-'}</TableCell>
                  <TableCell>{transaction.items}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{transaction.paymentMethod}</Badge>
                  </TableCell>
                  <TableCell className="font-bold">
                    Rp{transaction.total.toLocaleString('id-ID')}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={transaction.status === 'completed' ? 'default' : 'destructive'}
                    >
                      {transaction.status === 'completed' ? 'Selesai' : 'Batal'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
