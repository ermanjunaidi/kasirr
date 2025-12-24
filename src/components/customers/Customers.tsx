'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Plus, Edit, Trash2, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

interface Customer {
  id: number;
  name: string;
  phone: string;
  email?: string;
  points: number;
  totalSpent: number;
}

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 1, name: 'John Doe', phone: '081234567890', email: 'john@example.com', points: 150, totalSpent: 1500000 },
    { id: 2, name: 'Jane Smith', phone: '081234567891', email: 'jane@example.com', points: 300, totalSpent: 3000000 },
    { id: 3, name: 'Ahmad Fauzi', phone: '081234567892', points: 50, totalSpent: 500000 },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
  });

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  const handleAdd = () => {
    setEditingCustomer(null);
    setFormData({ name: '', phone: '', email: '' });
    setDialogOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email || '',
    });
    setDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Yakin ingin menghapus pelanggan ini?')) {
      setCustomers(customers.filter((c) => c.id !== id));
      toast.success('Pelanggan berhasil dihapus');
    }
  };

  const handleSave = () => {
    if (editingCustomer) {
      setCustomers(customers.map((c) =>
        c.id === editingCustomer.id ? { ...c, ...formData } : c
      ));
      toast.success('Pelanggan berhasil diupdate');
    } else {
      const newCustomer: Customer = {
        ...formData,
        id: Date.now(),
        points: 0,
        totalSpent: 0,
      };
      setCustomers([...customers, newCustomer]);
      toast.success('Pelanggan berhasil ditambahkan');
    }
    setDialogOpen(false);
  };

  const getMemberTier = (points: number) => {
    if (points >= 500) return { tier: 'Gold', color: 'bg-yellow-500' };
    if (points >= 200) return { tier: 'Silver', color: 'bg-slate-400' };
    return { tier: 'Bronze', color: 'bg-orange-600' };
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Manajemen Pelanggan</CardTitle>
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Tambah Pelanggan
          </Button>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <Search className="h-5 w-5 text-slate-500" />
          <Input
            placeholder="Cari pelanggan berdasarkan nama atau nomor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1"
          />
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[600px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Telepon</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Poin</TableHead>
                <TableHead>Total Belanja</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => {
                const { tier } = getMemberTier(customer.points);
                return (
                  <TableRow key={customer.id}>
                    <TableCell className="font-medium">{customer.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="h-3 w-3 text-slate-500" />
                        <span>{customer.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {customer.email ? (
                        <div className="flex items-center gap-2">
                          <Mail className="h-3 w-3 text-slate-500" />
                          <span className="text-sm">{customer.email}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{customer.points} poin</Badge>
                    </TableCell>
                    <TableCell>Rp{customer.totalSpent.toLocaleString('id-ID')}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{tier}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(customer)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(customer.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCustomer ? 'Edit Pelanggan' : 'Tambah Pelanggan Baru'}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Nama Pelanggan</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nama lengkap"
              />
            </div>

            <div className="space-y-2">
              <Label>Nomor Telepon</Label>
              <Input
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="08xxxxxxxxxx"
              />
            </div>

            <div className="space-y-2">
              <Label>Email (Opsional)</Label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleSave}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
