'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Save, Printer, Store, Database, Bell, DollarSign, Users } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    // Store Settings
    storeName: 'Toko Saya',
    storeAddress: 'Jl. Contoh No. 123',
    storePhone: '021-12345678',
    storeEmail: 'toko@example.com',

    // Tax Settings
    taxRate: 11,
    enableTax: true,

    // Receipt Settings
    receiptFooter: 'Terima kasih atas kunjungan Anda!',
    printLogo: true,
    showCustomerPhone: true,
    printCopies: 1,

    // Low Stock Alert
    lowStockThreshold: 10,
    enableLowStockAlert: true,

    // Payment Settings
    enableQRIS: true,
    enableCash: true,
    enableTransfer: true,
    enableCard: true,
    qrisProvider: 'gopay',

    // Branch Settings
    currentBranch: '1',
    enableMultiBranch: true,

    // Offline Mode
    enableOfflineMode: true,
    autoSyncWhenOnline: true,
  });

  const handleSave = () => {
    toast.success('Pengaturan berhasil disimpan');
    // TODO: Save to database/API
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Store className="h-6 w-6" />
            Pengaturan
          </CardTitle>
          <p className="text-slate-500">Konfigurasi sistem kasir</p>
        </CardHeader>
      </Card>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
          <TabsTrigger value="general" className="gap-2">
            <Store className="h-4 w-4" />
            Umum
          </TabsTrigger>
          <TabsTrigger value="payment" className="gap-2">
            <DollarSign className="h-4 w-4" />
            Pembayaran
          </TabsTrigger>
          <TabsTrigger value="receipt" className="gap-2">
            <Printer className="h-4 w-4" />
            Struk
          </TabsTrigger>
          <TabsTrigger value="branch" className="gap-2">
            <Users className="h-4 w-4" />
            Cabang
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Toko</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Nama Toko</Label>
                  <Input
                    value={settings.storeName}
                    onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Nomor Telepon</Label>
                  <Input
                    value={settings.storePhone}
                    onChange={(e) => setSettings({ ...settings, storePhone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Alamat Toko</Label>
                <Input
                  value={settings.storeAddress}
                  onChange={(e) => setSettings({ ...settings, storeAddress: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={settings.storeEmail}
                  onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pajak & Diskon</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Aktifkan Pajak</Label>
                  <p className="text-sm text-slate-500">Menerapkan pajak pada setiap transaksi</p>
                </div>
                <Switch
                  checked={settings.enableTax}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableTax: checked })}
                />
              </div>

              {settings.enableTax && (
                <div className="space-y-2">
                  <Label>Tarif Pajak (%)</Label>
                  <Input
                    type="number"
                    value={settings.taxRate}
                    onChange={(e) => setSettings({ ...settings, taxRate: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              )}

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Notifikasi Stok Menipis</Label>
                  <p className="text-sm text-slate-500">Peringatan saat stok mencapai batas minimum</p>
                </div>
                <Switch
                  checked={settings.enableLowStockAlert}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableLowStockAlert: checked })}
                />
              </div>

              {settings.enableLowStockAlert && (
                <div className="space-y-2">
                  <Label>Batas Minimum Stok</Label>
                  <Input
                    type="number"
                    value={settings.lowStockThreshold}
                    onChange={(e) => setSettings({ ...settings, lowStockThreshold: parseInt(e.target.value) || 0 })}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="payment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Metode Pembayaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Cash</Label>
                  <p className="text-sm text-slate-500">Pembayaran tunai</p>
                </div>
                <Switch
                  checked={settings.enableCash}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableCash: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>QRIS</Label>
                  <p className="text-sm text-slate-500">Pembayaran via QR Code</p>
                </div>
                <Switch
                  checked={settings.enableQRIS}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableQRIS: checked })}
                />
              </div>

              {settings.enableQRIS && (
                <div className="space-y-2">
                  <Label>Provider QRIS</Label>
                  <Select
                    value={settings.qrisProvider}
                    onValueChange={(value) => setSettings({ ...settings, qrisProvider: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gopay">GoPay</SelectItem>
                      <SelectItem value="ovo">OVO</SelectItem>
                      <SelectItem value="dana">DANA</SelectItem>
                      <SelectItem value="shopeepay">ShopeePay</SelectItem>
                      <SelectItem value="midtrans">Midtrans</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Transfer Bank</Label>
                  <p className="text-sm text-slate-500">Pembayaran via transfer bank</p>
                </div>
                <Switch
                  checked={settings.enableTransfer}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableTransfer: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Kartu Kredit/Debit</Label>
                  <p className="text-sm text-slate-500">Pembayaran via kartu</p>
                </div>
                <Switch
                  checked={settings.enableCard}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableCard: checked })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Receipt Settings */}
        <TabsContent value="receipt" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Struk</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Cetak Logo</Label>
                  <p className="text-sm text-slate-500">Tampilkan logo pada struk</p>
                </div>
                <Switch
                  checked={settings.printLogo}
                  onCheckedChange={(checked) => setSettings({ ...settings, printLogo: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Tampilkan Telepon Pelanggan</Label>
                  <p className="text-sm text-slate-500">Tampilkan nomor telepon pelanggan pada struk</p>
                </div>
                <Switch
                  checked={settings.showCustomerPhone}
                  onCheckedChange={(checked) => setSettings({ ...settings, showCustomerPhone: checked })}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Footer Struk</Label>
                <Input
                  value={settings.receiptFooter}
                  onChange={(e) => setSettings({ ...settings, receiptFooter: e.target.value })}
                  placeholder="Terima kasih atas kunjungan Anda!"
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <Label>Jumlah Copy</Label>
                <Input
                  type="number"
                  min="1"
                  max="5"
                  value={settings.printCopies}
                  onChange={(e) => setSettings({ ...settings, printCopies: parseInt(e.target.value) || 1 })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branch Settings */}
        <TabsContent value="branch" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Cabang</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Multi Cabang</Label>
                  <p className="text-sm text-slate-500">Aktifkan manajemen multi cabang</p>
                </div>
                <Switch
                  checked={settings.enableMultiBranch}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableMultiBranch: checked })}
                />
              </div>

              {settings.enableMultiBranch && (
                <div className="space-y-2">
                  <Label>Cabang Aktif</Label>
                  <Select
                    value={settings.currentBranch}
                    onValueChange={(value) => setSettings({ ...settings, currentBranch: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Cabang Utama</SelectItem>
                      <SelectItem value="2">Cabang 2</SelectItem>
                      <SelectItem value="3">Cabang 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Mode Offline</Label>
                  <p className="text-sm text-slate-500">Gunakan aplikasi saat tidak ada koneksi internet</p>
                </div>
                <Switch
                  checked={settings.enableOfflineMode}
                  onCheckedChange={(checked) => setSettings({ ...settings, enableOfflineMode: checked })}
                />
              </div>

              {settings.enableOfflineMode && (
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-sync Saat Online</Label>
                    <p className="text-sm text-slate-500">Sinkronkan data otomatis saat koneksi tersedia</p>
                  </div>
                  <Switch
                    checked={settings.autoSyncWhenOnline}
                    onCheckedChange={(checked) => setSettings({ ...settings, autoSyncWhenOnline: checked })}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card>
        <CardContent className="pt-6">
          <Button onClick={handleSave} className="w-full md:w-auto gap-2">
            <Save className="h-4 w-4" />
            Simpan Pengaturan
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
