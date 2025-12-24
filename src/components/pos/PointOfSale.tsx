'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { useCartStore, CartItem } from '@/lib/store/cart';
import { Search, Plus, Minus, Trash2, Receipt, Printer, Share2, X, QrCode, CreditCard, DollarSign, Smartphone, ShoppingCart, Package } from 'lucide-react';
import { toast } from 'sonner';

export default function PointOfSale() {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<any[]>([]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'cash' | 'qris' | 'transfer' | 'card' | null>(null);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [receiptDialogOpen, setReceiptDialogOpen] = useState(false);
  const [lastTransactionNumber, setLastTransactionNumber] = useState('');
  const [paidAmount, setPaidAmount] = useState(0);

  const {
    items,
    subtotal,
    tax,
    discount,
    total,
    paid,
    change,
    paymentMethod,
    notes,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    setDiscount,
    setPaid,
    setPaymentMethod,
    setNotes,
    customerName,
    setCustomer,
  } = useCartStore();

  // Mock products data (nanti akan diganti dengan API)
  useEffect(() => {
    const mockProducts = [
      { id: 1, name: 'Kopi Susu', price: 15000, barcode: '123456789', stock: 50 },
      { id: 2, name: 'Es Teh Manis', price: 8000, barcode: '123456790', stock: 100 },
      { id: 3, name: 'Nasi Goreng', price: 25000, barcode: '123456791', stock: 30 },
      { id: 4, name: 'Mie Goreng', price: 20000, barcode: '123456792', stock: 40 },
      { id: 5, name: 'Ayam Bakar', price: 30000, barcode: '123456793', stock: 25 },
      { id: 6, name: 'Jus Jeruk', price: 12000, barcode: '123456794', stock: 60 },
    ];
    setProducts(mockProducts);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredProducts = products.filter((product) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      product.name.toLowerCase().includes(searchLower) ||
      product.barcode?.includes(searchLower)
    );
  });

  const addToCart = (product: any) => {
    addItem({
      id: Date.now(),
      productId: product.id,
      name: product.name,
      barcode: product.barcode,
      price: product.price,
      quantity: 1,
      discount: 0,
      subtotal: product.price,
    });
    toast.success(`${product.name} ditambahkan ke keranjang`);
  };

  const handleCheckout = async () => {
    if (items.length === 0) {
      toast.error('Keranjang masih kosong');
      return;
    }

    setPaymentDialogOpen(true);
  };

  const processPayment = async () => {
    if (!selectedPaymentMethod) {
      toast.error('Pilih metode pembayaran');
      return;
    }

    if (selectedPaymentMethod === 'cash' && paid < total) {
      toast.error('Pembayaran kurang');
      return;
    }

    // Simulate processing payment
    toast.loading('Memproses pembayaran...');

    setTimeout(() => {
      const transactionNumber = `TRX${Date.now()}`;
      setLastTransactionNumber(transactionNumber);
      setPaymentDialogOpen(false);
      setReceiptDialogOpen(true);
      setPaidAmount(selectedPaymentMethod === 'cash' ? paid : total);

      // Clear cart after successful payment
      clearCart();
      toast.success('Pembayaran berhasil!');
    }, 1500);
  };

  const printReceipt = () => {
    window.print();
    toast.success('Struk sedang dicetak...');
  };

  const sendReceipt = (method: 'email' | 'whatsapp') => {
    toast.success(`Struk dikirim via ${method === 'email' ? 'Email' : 'WhatsApp'}`);
    setReceiptDialogOpen(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Product Selection */}
      <div className="lg:col-span-2 space-y-4">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Search className="h-5 w-5 text-slate-500" />
              <Input
                placeholder="Cari produk berdasarkan nama atau barcode..."
                value={searchTerm}
                onChange={handleSearch}
                className="flex-1"
                autoFocus
              />
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px] pr-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="hover:shadow-lg transition-all cursor-pointer hover:border-emerald-500"
                    onClick={() => addToCart(product)}
                  >
                    <CardContent className="p-4">
                      <div className="aspect-square bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900 dark:to-emerald-800 rounded-lg mb-3 flex items-center justify-center">
                        <Package className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          {product.barcode}
                        </Badge>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          Rp{product.price.toLocaleString('id-ID')}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1">Stok: {product.stock}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Cart */}
      <div className="space-y-4">
        <Card className="shadow-lg sticky top-4">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Keranjang Belanja</CardTitle>
              {items.length > 0 && (
                <Badge variant="destructive" className="animate-pulse">
                  {items.length}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ScrollArea className="h-[300px] pr-4">
              {items.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <ShoppingCart className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Keranjang kosong</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <Card key={item.id} className="p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.name}</h4>
                          <p className="text-xs text-slate-500">{item.barcode}</p>
                          <p className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                            Rp{item.price.toLocaleString('id-ID')}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-red-500 hover:text-red-700"
                          onClick={() => removeItem(item.productId)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <p className="font-bold text-sm">
                          Rp{item.subtotal.toLocaleString('id-ID')}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </ScrollArea>

            <Separator />

            {/* Order Summary */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Subtotal</span>
                <span className="font-medium">Rp{subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Pajak (11%)</span>
                <span className="font-medium">Rp{tax.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Diskon</span>
                <span className="font-medium text-red-500">
                  -Rp{discount.toLocaleString('id-ID')}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  Rp{total.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {customerName && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-600">Pelanggan:</span>
                <Badge variant="outline">{customerName}</Badge>
              </div>
            )}

            <Input
              placeholder="Catatan..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <Button
              className="w-full h-12 text-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
              onClick={handleCheckout}
              disabled={items.length === 0}
            >
              <DollarSign className="h-5 w-5 mr-2" />
              Bayar Sekarang
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Payment Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl">Pilih Metode Pembayaran</DialogTitle>
            <p className="text-slate-500">Total: Rp{total.toLocaleString('id-ID')}</p>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <Button
              variant={selectedPaymentMethod === 'cash' ? 'default' : 'outline'}
              className="h-24 flex-col gap-2 text-lg"
              onClick={() => {
                setSelectedPaymentMethod('cash');
                setPaymentMethod('cash');
              }}
            >
              <DollarSign className="h-8 w-8" />
              Cash
            </Button>
            <Button
              variant={selectedPaymentMethod === 'qris' ? 'default' : 'outline'}
              className="h-24 flex-col gap-2 text-lg"
              onClick={() => {
                setSelectedPaymentMethod('qris');
                setPaymentMethod('qris');
              }}
            >
              <QrCode className="h-8 w-8" />
              QRIS
            </Button>
            <Button
              variant={selectedPaymentMethod === 'transfer' ? 'default' : 'outline'}
              className="h-24 flex-col gap-2 text-lg"
              onClick={() => {
                setSelectedPaymentMethod('transfer');
                setPaymentMethod('transfer');
              }}
            >
              <Smartphone className="h-8 w-8" />
              Transfer
            </Button>
            <Button
              variant={selectedPaymentMethod === 'card' ? 'default' : 'outline'}
              className="h-24 flex-col gap-2 text-lg"
              onClick={() => {
                setSelectedPaymentMethod('card');
                setPaymentMethod('card');
              }}
            >
              <CreditCard className="h-8 w-8" />
              Kartu
            </Button>
          </div>

          {selectedPaymentMethod === 'cash' && (
            <div className="space-y-2 mt-4">
              <Label>Uang Tunai</Label>
              <Input
                type="number"
                value={paid || ''}
                onChange={(e) => {
                  const value = parseFloat(e.target.value) || 0;
                  setPaid(value);
                }}
                placeholder="Masukkan jumlah uang"
              />
              {paid >= total && (
                <div className="text-center py-3 bg-emerald-50 dark:bg-emerald-900 rounded-lg">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Kembalian</p>
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    Rp{change.toLocaleString('id-ID')}
                  </p>
                </div>
              )}
            </div>
          )}

          <DialogFooter className="mt-6">
            <Button
              variant="outline"
              onClick={() => setPaymentDialogOpen(false)}
            >
              Batal
            </Button>
            <Button
              className="flex-1 bg-emerald-600 hover:bg-emerald-700"
              onClick={processPayment}
              disabled={!selectedPaymentMethod}
            >
              Proses Pembayaran
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={receiptDialogOpen} onOpenChange={setReceiptDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Pembayaran Ber!</DialogTitle>
          </DialogHeader>

          <div className="bg-white border-2 border-dashed border-slate-300 p-6 rounded-lg font-mono text-sm">
            <div className="text-center mb-4">
              <h2 className="font-bold text-lg">TOKO ANDA</h2>
              <p className="text-xs text-slate-600">Jl. Contoh No. 123</p>
              <p className="text-xs text-slate-600">Telp: 021-12345678</p>
            </div>

            <Separator className="my-2" />

            <div className="space-y-1 mb-4">
              <div className="flex justify-between">
                <span>No:</span>
                <span>{lastTransactionNumber}</span>
              </div>
              <div className="flex justify-between">
                <span>Tanggal:</span>
                <span>{new Date().toLocaleDateString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span>Kasir:</span>
                <span>Admin</span>
              </div>
            </div>

            <Separator className="my-2" />

            <div className="space-y-1 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-xs">
                  <div className="flex-1">
                    <p>{item.name}</p>
                    <p className="text-slate-500">
                      {item.quantity} x Rp{item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                  <p className="font-medium">
                    Rp{item.subtotal.toLocaleString('id-ID')}
                  </p>
                </div>
              ))}
            </div>

            <Separator className="my-2" />

            <div className="space-y-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rp{subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span>Pajak (11%)</span>
                <span>Rp{tax.toLocaleString('id-ID')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-red-500">
                  <span>Diskon</span>
                  <span>-Rp{discount.toLocaleString('id-ID')}</span>
                </div>
              )}
              <Separator className="my-2" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>Rp{total.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span>Bayar</span>
                <span>Rp{paidAmount.toLocaleString('id-ID')}</span>
              </div>
              {change > 0 && (
                <div className="flex justify-between font-bold">
                  <span>Kembalian</span>
                  <span>Rp{change.toLocaleString('id-ID')}</span>
                </div>
              )}
            </div>

            <Separator className="my-2" />

            <div className="text-center text-xs text-slate-500 mt-4">
              <p>Terima kasih atas kunjungan Anda!</p>
              <p>Barang yang sudah dibeli tidak dapat ditukar</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <Button onClick={printReceipt} className="gap-2">
              <Printer className="h-4 w-4" />
              Cetak Struk
            </Button>
            <Button
              variant="outline"
              onClick={() => sendReceipt('whatsapp')}
              className="gap-2"
            >
              <Share2 className="h-4 w-4" />
              Kirim WA
            </Button>
          </div>

          <Button
            variant="ghost"
            className="w-full mt-2"
            onClick={() => setReceiptDialogOpen(false)}
          >
            Tutup
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
