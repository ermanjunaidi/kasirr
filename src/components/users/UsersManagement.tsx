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
import { Search, Plus, Edit, Trash2, Shield, User } from 'lucide-react';
import { toast } from 'sonner';

interface User {
  id: number;
  username: string;
  name: string;
  email?: string;
  phone?: string;
  role: 'admin' | 'kasir' | 'owner';
  branch: string;
  isActive: boolean;
}

export default function UsersManagement() {
  const [users, setUsers] = useState<User[]>([
    { id: 1, username: 'admin', name: 'Super Admin', email: 'admin@pos.com', role: 'admin', branch: 'All Branches', isActive: true },
    { id: 2, username: 'kasir1', name: 'Budi Santoso', email: 'budi@pos.com', role: 'kasir', branch: 'Cabang Utama', isActive: true },
    { id: 3, username: 'kasir2', name: 'Siti Aminah', email: 'siti@pos.com', role: 'kasir', branch: 'Cabang 2', isActive: true },
    { id: 4, username: 'owner', name: 'Pemilik Toko', email: 'owner@pos.com', role: 'owner', branch: 'All Branches', isActive: true },
  ]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    phone: '',
    role: 'kasir' as 'admin' | 'kasir' | 'owner',
    branch: '',
    password: '',
  });

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({
      username: '',
      name: '',
      email: '',
      phone: '',
      role: 'kasir',
      branch: '',
      password: '',
    });
    setDialogOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      username: user.username,
      name: user.name,
      email: user.email || '',
      phone: user.phone || '',
      role: user.role,
      branch: user.branch,
      password: '',
    });
    setDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Yakin ingin menghapus pengguna ini?')) {
      setUsers(users.filter((u) => u.id !== id));
      toast.success('Pengguna berhasil dihapus');
    }
  };

  const handleToggleStatus = (id: number) => {
    setUsers(users.map((u) =>
      u.id === id ? { ...u, isActive: !u.isActive } : u
    ));
    toast.success('Status pengguna berhasil diupdate');
  };

  const handleSave = () => {
    if (editingUser) {
      setUsers(users.map((u) =>
        u.id === editingUser.id ? { ...u, ...formData } : u
      ));
      toast.success('Pengguna berhasil diupdate');
    } else {
      const newUser: User = {
        ...formData,
        id: Date.now(),
        isActive: true,
      };
      setUsers([...users, newUser]);
      toast.success('Pengguna berhasil ditambahkan');
    }
    setDialogOpen(false);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-red-600">Admin</Badge>;
      case 'owner':
        return <Badge className="bg-purple-600">Owner</Badge>;
      default:
        return <Badge className="bg-blue-600">Kasir</Badge>;
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-2xl">Manajemen Pengguna</CardTitle>
          <Button onClick={handleAdd} className="gap-2">
            <Plus className="h-4 w-4" />
            Tambah Pengguna
          </Button>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <Search className="h-5 w-5 text-slate-500" />
          <Input
            placeholder="Cari pengguna..."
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
              <TableHead>Username</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>Email / Phone</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Cabang</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-500" />
                  {user.username}
                </TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {user.email && <div className="text-sm">{user.email}</div>}
                    {user.phone && <div className="text-xs text-slate-500">{user.phone}</div>}
                  </div>
                </TableCell>
                <TableCell>{getRoleBadge(user.role)}</TableCell>
                <TableCell>{user.branch}</TableCell>
                <TableCell>
                  <Badge variant={user.isActive ? 'default' : 'secondary'}>
                    {user.isActive ? 'Aktif' : 'Nonaktif'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleEdit(user)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleToggleStatus(user.id)}
                    >
                      <Shield className={`h-4 w-4 ${user.isActive ? 'text-amber-500' : 'text-emerald-500'}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(user.id)}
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

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}</DialogTitle>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Username</Label>
                <Input
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  placeholder="username"
                />
              </div>
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nama lengkap"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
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
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Role</Label>
                <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value as any })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="kasir">Kasir</SelectItem>
                    <SelectItem value="owner">Owner</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Cabang</Label>
                <Input
                  value={formData.branch}
                  onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                  placeholder="Cabang Utama"
                />
              </div>
            </div>

            {!editingUser && (
              <div className="space-y-2">
                <Label>Password</Label>
                <Input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimal 6 karakter"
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
    </Card>
  );
}
