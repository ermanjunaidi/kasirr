'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Search, Plus, Edit, Trash2, Tag, Percent, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

interface Discount {
  id: number;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  minPurchase: number;
  maxDiscount?: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

interface Voucher {
  id: number;
  code: string;
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  minPurchase: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  validFrom: string;
  validUntil: string;
  branch?: string;
  isActive: boolean;
}

export default function DiscountsManagement() {
  const [discounts, setDiscounts] = useState<Discount[]>([
    { id: 1, name: 'Diskon Weekend', type: 'percentage', value: 20, minPurchase: 100000, maxDiscount: 50000, startDate: '2024-01-13', endDate: '2024-12-31', isActive: true },
    { id: 2, name: 'Potongan Rp 10.000', type: 'fixed', value: 10000, minPurchase: 50000, startDate: '2024-01-01', endDate: '2024-12-31', isActive: true },
  ]);

  const [vouchers, setVouchers] = useState<Voucher[]>([
    { id: 1, code: 'HEMAT20', name: 'Diskon Hemat 20%', type: 'percentage', value: 20, minPurchase: 100000, maxDiscount: 20000, usageLimit: 100, usedCount: 45, validFrom: '2024-01-01', validUntil: '2024-12-31', isActive: true },
    { id: 2, code: 'WELCOME10', name: 'Welcome Bonus', type: 'fixed', value: 10000, minPurchase: 50000, usageLimit: 500, usedCount: 125, validFrom: '2024-01-01', validUntil: '2024-06-30', isActive: true },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<'discount' | 'voucher'>('discount');
  const [editingItem, setEditingItem] = useState<Discount | Voucher | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: 0,
    minPurchase: 0,
    maxDiscount: 0,
    startDate: '',
    endDate: '',
    usageLimit: 0,
    branch: '',
  });

  const filteredDiscounts = discounts.filter((discount) =>
    discount.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredVouchers = vouchers.filter((voucher) =>
    voucher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    voucher.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = (type: 'discount' | 'voucher') => {
    setDialogType(type);
    setEditingItem(null);
    setFormData({
      name: '',
      code: '',
      type: 'percentage',
      value: 0,
      minPurchase: 0,
      maxDiscount: 0,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      usageLimit: 0,
      branch: '',
    });
    setDialogOpen(true);
  };

  const handleEdit = (item: Discount | Voucher, type: 'discount' | 'voucher') => {
    setDialogType(type);
    setEditingItem(item);
    setFormData({
      name: item.name,
      code: 'code' in item ? item.code : '',
      type: item.type,
      value: item.value,
      minPurchase: item.minPurchase,
      maxDiscount: item.maxDiscount || 0,
      startDate: 'startDate' in item ? item.startDate : item.validFrom,
      endDate: 'endDate' in item ? item.endDate : item.validUntil,
      usageLimit: 'usageLimit' in item ? item.usageLimit || 0 : 0,
      branch: 'branch' in item ? item.branch || '' : '',
    });
    setDialogOpen(true);
  };

  const handleDelete = (id: number, type: 'discount' | 'voucher') => {
    if (confirm('Yakin ingin menghapus ini?')) {
      if (type === 'discount') {
        setDiscounts(discounts.filter((d) => d.id !== id));
      } else {
        setVouchers(vouchers.filter((v) => v.id !== id));
      }
      toast.success('Item berhasil dihapus');
    }
  };

  const handleToggleStatus = (id: number, type: 'discount' | 'voucher') => {
    if (type === 'discount') {
      setDiscounts(discounts.map((d) =>
        d.id === id ? { ...d, isActive: !d.isActive } : d
      ));
    } else {
      setVouchers(vouchers.map((v) =>
        v.id === id ? { ...v, isActive: !v.isActive } : v
      ));
    }
    toast.success('Status berhasil diupdate');
  };

  const handleSave = () => {
    if (dialogType === 'discount') {
      if (editingItem) {
        setDiscounts(discounts.map((d) =>
          d.id === editingItem.id ? { ...d, ...formData } : d
        ));
        toast.success('Diskon berhasil diupdate');
      } else {
        const newDiscount: Discount = {
          ...formData,
          id: Date.now(),
          startDate: formData.startDate,
          endDate: formData.endDate,
          isActive: true,
        };
        setDiscounts([...discounts, newDiscount]);
        toast.success('Diskon berhasil ditambahkan');
      }
    } else {
      if (editingItem) {
        setVouchers(vouchers.map((v) =>
          v.id === editingItem.id ? { ...v, ...formData } : v
        ));
        toast.success('Voucher berhasil diupdate');
      } else {
        const newVoucher: Voucher = {
          ...formData,
          id: Date.now(),
          validFrom: formData.startDate,
          validUntil: formData.endDate,
          usageLimit: formData.usageLimit || undefined,
          usedCount: 0,
          isActive: true,
        };
        setVouchers([...vouchers, newVoucher]);
        toast.success('Voucher berhasil ditambahkan');
      }
    }
    setDialogOpen(false);
  };

  const getUsageProgress = (used: number, limit?: number) => {
    if (!limit) return { percent: 0, color: 'bg-slate-200' };
    const percent = (used / limit) * 100;
    if (percent >= 100) return { percent, color: 'bg-red-500' };
    if (percent >= 80) return { percent, color: 'bg-amber-500' };
    return { percent, color: 'bg-emerald-500' };
  };

  return (
    <div className="space-y-6">
      {/* Discounts */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Diskon & Promo</CardTitle>
              <p className="text-sm text-slate-500">Diskon otomatis berdasarkan promo aktif</p>
            </div>
            <Button onClick={() => handleAdd('discount')} className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Diskon
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Nilai</TableHead>
                <TableHead>Min. Belanja</TableHead>
                <TableHead>Max. Diskon</TableHead>
                <TableHead>Periode</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {discounts.map((discount) => (
                <TableRow key={discount.id}>
                  <TableCell className="font-medium">{discount.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="gap-1">
                      {discount.type === 'percentage' ? <Percent className="h-3 w-3" /> : <DollarSign className="h-3 w-3" />}
                      {discount.type === 'percentage' ? 'Persentase' : 'Nominal'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {discount.type === 'percentage'
                      ? `${discount.value}%`
                      : `Rp${discount.value.toLocaleString('id-ID')}`
                    }
                  </TableCell>
                  <TableCell>Rp{discount.minPurchase.toLocaleString('id-ID')}</TableCell>
                  <TableCell>
                    {discount.maxDiscount
                      ? `Rp${discount.maxDiscount.toLocaleString('id-ID')}`
                      : '-'
                    }
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>{new Date(discount.startDate).toLocaleDateString('id-ID')}</div>
                      <div className="text-slate-500">s/d {new Date(discount.endDate).toLocaleDateString('id-ID')}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Switch
                      checked={discount.isActive}
                      onCheckedChange={() => handleToggleStatus(discount.id, 'discount')}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(discount, 'discount')}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(discount.id, 'discount')}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Vouchers */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Voucher</CardTitle>
              <p className="text-sm text-slate-500">Kode voucher untuk pelanggan</p>
            </div>
            <Button onClick={() => handleAdd('voucher')} className="gap-2">
              <Plus className="h-4 w-4" />
              Tambah Voucher
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kode</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Nilai</TableHead>
                <TableHead>Penggunaan</TableHead>
                <TableHead>Masa Berlaku</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vouchers.map((voucher) => {
                const { percent, color } = getUsageProgress(voucher.usedCount, voucher.usageLimit);
                return (
                  <TableRow key={voucher.id}>
                    <TableCell className="font-mono font-bold text-emerald-600">{voucher.code}</TableCell>
                    <TableCell>{voucher.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="gap-1">
                        {voucher.type === 'percentage' ? <Percent className="h-3 w-3" /> : <DollarSign className="h-3 w-3" />}
                        {voucher.type === 'percentage' ? 'Persentase' : 'Nominal'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {voucher.type === 'percentage'
                        ? `${voucher.value}%`
                        : `Rp${voucher.value.toLocaleString('id-ID')}`
                      }
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="text-sm">
                          {voucher.usedCount} / {voucher.usageLimit || '∞'}
                        </div>
                        {voucher.usageLimit && (
                          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div className={`h-full ${color}`} style={{ width: `${percent}%` }} />
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{new Date(voucher.validFrom).toLocaleDateString('id-ID')}</div>
                        <div className="text-slate-500">s/d {new Date(voucher.validUntil).toLocaleDateString('id-ID')}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={voucher.isActive}
                        onCheckedChange={() => handleToggleStatus(voucher.id, 'voucher')}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(voucher, 'voucher')}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(voucher.id, 'voucher')}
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
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit' : 'Tambah'} {dialogType === 'discount' ? 'Diskon' : 'Voucher'}
            </DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Nama {dialogType === 'discount' ? 'Diskon' : 'Voucher'}</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Contoh: Diskon Weekend"
              />
            </div>

            {dialogType === 'voucher' && (
              <div className="space-y-2">
                <Label>Kode Voucher</Label>
                <Input
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                  placeholder="HEMAT20"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tipe</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value as any })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Persentase (%)</SelectItem>
                    <SelectItem value="fixed">Nominal (Rp)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Nilai</Label>
                <Input
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                  placeholder={formData.type === 'percentage' ? '20' : '10000'}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Min. Belanja</Label>
                <Input
                  type="number"
                  value={formData.minPurchase}
                  onChange={(e) => setFormData({ ...formData, minPurchase: parseFloat(e.target.value) || 0 })}
                  placeholder="100000"
                />
              </div>
              <div className="space-y-2">
                <Label>Max. Diskon</Label>
                <Input
                  type="number"
                  value={formData.maxDiscount}
                  onChange={(e) => setFormData({ ...formData, maxDiscount: parseFloat(e.target.value) || 0 })}
                  placeholder="Opsional"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tanggal Mulai</Label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Tanggal Berakhir</Label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>

            {dialogType === 'voucher' && (
              <div className="space-y-2">
                <Label>Batas Penggunaan (Opsional)</Label>
                <Input
                  type="number"
                  value={formData.usageLimit}
                  onChange={(e) => setFormData({ ...formData, usageLimit: parseInt(e.target.value) || 0 })}
                  placeholder="Kosongkan untuk unlimited"
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleSave}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
