'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Plus, ArrowDownCircle, ArrowUpCircle, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

interface StockItem {
  id: number;
  productId: number;
  productName: string;
  barcode: string;
  sku: string;
  quantity: number;
  minStock: number;
  branch: string;
  lastRestocked: string;
}

export default function StockManagement() {
  const [stockItems, setStockItems] = useState<StockItem[]>([
    { id: 1, productId: 1, productName: 'Kopi Susu', barcode: '123456789', sku: 'KOP-001', quantity: 45, minStock: 10, branch: 'Cabang Utama', lastRestocked: '2024-01-15' },
    { id: 2, productId: 2, productName: 'Es Teh Manis', barcode: '123456790', sku: 'TEH-001', quantity: 95, minStock: 20, branch: 'Cabang Utama', lastRestocked: '2024-01-14' },
    { id: 3, productId: 3, productName: 'Nasi Goreng', barcode: '123456791', sku: 'NAS-001', quantity: 5, minStock: 10, branch: 'Cabang Utama', lastRestocked: '2024-01-10' },
    { id: 4, productId: 4, productName: 'Mie Goreng', barcode: '123456792', sku: 'MIE-001', quantity: 40, minStock: 10, branch: 'Cabang 2', lastRestocked: '2024-01-12' },
    { id: 5, productId: 5, productName: 'Ayam Bakar', barcode: '123456793', sku: 'AYM-001', quantity: 3, minStock: 10, branch: 'Cabang Utama', lastRestocked: '2024-01-08' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [movementDialogOpen, setMovementDialogOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState<StockItem | null>(null);
  const [movementType, setMovementType] = useState<'in' | 'out' | 'adjustment'>('in');
  const [quantity, setQuantity] = useState(0);
  const [notes, setNotes] = useState('');

  const lowStockItems = stockItems.filter((item) => item.quantity <= item.minStock);

  const filteredStockItems = stockItems.filter((item) =>
    item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.barcode.includes(searchTerm) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleMovement = (item: StockItem, type: 'in' | 'out' | 'adjustment') => {
    setSelectedStock(item);
    setMovementType(type);
    setQuantity(0);
    setNotes('');
    setMovementDialogOpen(true);
  };

  const handleSaveMovement = () => {
    if (!selectedStock || quantity <= 0) return;

    const newQuantity = movementType === 'out'
      ? selectedStock.quantity - quantity
      : selectedStock.quantity + quantity;

    if (newQuantity < 0) {
      toast.error('Stok tidak bisa negatif');
      return;
    }

    setStockItems(stockItems.map((item) =>
      item.id === selectedStock.id
        ? { ...item, quantity: newQuantity, lastRestocked: new Date().toISOString().split('T')[0] }
        : item
    ));

    toast.success(`Stok berhasil ${movementType === 'in' ? 'ditambahkan' : movementType === 'out' ? 'dikurangi' : 'diadjust'}`);
    setMovementDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Card className="shadow-lg border-amber-200 bg-amber-50 dark:bg-amber-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" />
              Peringatan Stok Menipis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-2 bg-white dark:bg-slate-800 rounded-lg">
                  <div>
                    <p className="font-medium">{item.productName}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.barcode}</p>
                  </div>
                  <Badge variant="destructive">{item.quantity} / {item.minStock}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stock Table */}
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl">Manajemen Stok</CardTitle>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <Search className="h-5 w-5 text-slate-500" />
            <Input
              placeholder="Cari produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produk</TableHead>
                <TableHead>Barcode / SKU</TableHead>
                <TableHead>Cabang</TableHead>
                <TableHead>Stok</TableHead>
                <TableHead>Min. Stok</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Terakhir Restock</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStockItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.productName}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm">{item.barcode}</div>
                      <div className="text-xs text-slate-500">{item.sku}</div>
                    </div>
                  </TableCell>
                  <TableCell>{item.branch}</TableCell>
                  <TableCell className="font-bold">{item.quantity}</TableCell>
                  <TableCell>{item.minStock}</TableCell>
                  <TableCell>
                    {item.quantity <= item.minStock ? (
                      <Badge variant="destructive">Menipis</Badge>
                    ) : (
                      <Badge variant="outline">Aman</Badge>
                    )}
                  </TableCell>
                  <TableCell>{new Date(item.lastRestocked).toLocaleDateString('id-ID')}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleMovement(item, 'in')}
                        className="gap-1"
                      >
                        <ArrowUpCircle className="h-3 w-3 text-emerald-600" />
                        Masuk
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleMovement(item, 'out')}
                        className="gap-1"
                      >
                        <ArrowDownCircle className="h-3 w-3 text-red-600" />
                        Keluar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Stock Movement Dialog */}
      <Dialog open={movementDialogOpen} onOpenChange={setMovementDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {movementType === 'in' ? 'Stok Masuk' : movementType === 'out' ? 'Stok Keluar' : 'Adjustment Stok'}
            </DialogTitle>
          </DialogHeader>

          {selectedStock && (
            <div className="grid gap-4 py-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <p className="font-medium">{selectedStock.productName}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Stok saat ini: {selectedStock.quantity}</p>
              </div>

              <div className="space-y-2">
                <Label>Jumlah</Label>
                <Input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                  placeholder="Masukkan jumlah"
                  min="1"
                />
              </div>

              <div className="space-y-2">
                <Label>Catatan</Label>
                <Input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Opsional"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setMovementDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleSaveMovement}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
