"use client";

import { useState, useRef } from "react";
import Image from 'next/image';
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import {
  useGetAddonsQuery,
  useUpdateAddonMutation,
  useCreateAddonMutation,
  useDeleteAddonMutation,
} from "@/app/features/addons/addonsApi";
import { Addon } from "@/app/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Pencil, Plus, Package, AlertTriangle, Zap, X, Image as ImageIcon, Wrench, Target, CheckCircle, XCircle, Play, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function AddonInventory() {
  const { data: addons = [], isLoading, error } = useGetAddonsQuery();

  console.log(addons, "addons-data-check", error, isLoading);

  const [updateAddon] = useUpdateAddonMutation();
  const [createAddon] = useCreateAddonMutation();
  const [deleteAddon] = useDeleteAddonMutation();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const universalAddons = addons.filter((a) => a.type === "universal");
  const bumpAddons = addons.filter((a) => a.type === "bump");

  const handleUpdateAddon = async (updatedAddon: Addon, onSuccess?: () => void) => {
    try {
      await updateAddon(updatedAddon).unwrap();
      toast.success(`${updatedAddon.name} updated successfully`);
      onSuccess?.();
    } catch (error) {
      toast.error("Failed to update addon");
      console.error("Update addon error:", error);
    }
  };

  const handleCreateAddon = async (newAddon: Omit<Addon, 'id'>, onSuccess?: () => void) => {
    try {
      await createAddon(newAddon).unwrap();
      toast.success(`${newAddon.name} created successfully`);
      onSuccess?.();
    } catch (error) {
      toast.error("Failed to create addon");
      console.error("Create addon error:", error);
    }
  };

  const handleDeleteAddon = async (addonId: number, addonName: string) => {
    if (window.confirm(`Are you sure you want to delete "${addonName}"? This action cannot be undone.`)) {
      try {
        await deleteAddon(addonId).unwrap();
        toast.success(`${addonName} deleted successfully`);
      } catch (error) {
        toast.error("Failed to delete addon");
        console.error("Delete addon error:", error);
      }
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="p-6 text-center">Loading addons...</div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="p-6 text-center text-destructive">
          Error loading addons
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Add-on Inventory</h1>
            <p className="text-muted-foreground mt-1">
              Manage universal add-ons and order bump products
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] text-black bg-white max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl">
                  <Plus className="w-5 h-5" />
                  Add New Product
                </DialogTitle>
                <p className="text-sm text-muted-foreground">
                  Create a new add-on or order bump product
                </p>
              </DialogHeader>
              <AddProductForm onSubmit={handleCreateAddon} onSuccess={() => setIsAddDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Package className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Products
                  </p>
                  <p className="text-2xl font-bold">{addons.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Low Stock</p>
                  <p className="text-2xl font-bold">
                    {addons.filter((a) => a.stock < 100).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Order Bumps</p>
                  <p className="text-2xl font-bold">{bumpAddons.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Universal Add-ons */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5" />
              Universal Add-ons
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Media</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {universalAddons.map((addon) => (
                  <AddonRow
                    key={addon.id}
                    addon={addon}
                    onUpdate={handleUpdateAddon}
                    onDelete={handleDeleteAddon}
                  />
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Order Bumps */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Order Bumps
              <Badge className="ml-2 bg-warning text-warning-foreground">
                Upsell
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Media</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bumpAddons.map((addon) => (
                  <AddonRow
                    key={addon.id}
                    addon={addon}
                    onUpdate={handleUpdateAddon}
                    onDelete={handleDeleteAddon}
                  />
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

interface AddProductFormProps {
  onSubmit: (addon: Omit<Addon, 'id'>, onSuccess?: () => void) => void;
  onSuccess: () => void;
}

function AddProductForm({ onSubmit, onSuccess }: AddProductFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    stock: 0,
    type: 'universal' as 'universal' | 'bump',
    stockStatus: 'in_stock' as 'in_stock' | 'medium' | 'low_stock',
    isActive: true,
    media: [] as { type: string; url: string }[],
  });

  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/ogg'];
    const allowedExtensions = /\.(jpeg|jpg|png|webp|mp4|webm|ogg)$/i;
    const maxSize = 80 * 1024 * 1024; // 80MB

    // Check MIME type first, then fallback to file extension
    const isValidType = allowedTypes.includes(file.type) || allowedExtensions.test(file.name);

    if (!isValidType) {
      toast.error(`Invalid file type: ${file.type || 'unknown'} for ${file.name}. Please select a valid image or video file (JPEG, PNG, WEBP, MP4, WebM, OGG)`);
      return false;
    }

    if (file.size > maxSize) {
      toast.error('File size must be less than 80MB');
      return false;
    }

    return true;
  };

  const uploadFiles = async (files: File[]): Promise<{ type: string; url: string }[]> => {
    const formData = new FormData();
    files.forEach(file => formData.append('media', file));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/addons/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Upload failed with status ${response.status}`);
      }

      const result = await response.json();
      return result.media || [];
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`Failed to upload files: ${(error as Error).message}`);
      return [];
    }
  };

  const handleFileSelect = async (files: FileList) => {
    const validFiles = Array.from(files).filter(validateFile);
    if (validFiles.length === 0) return;

    setIsUploading(true);
    const uploadedMedia = await uploadFiles(validFiles);

    if (uploadedMedia.length > 0) {
      setFormData({ ...formData, media: [...formData.media, ...uploadedMedia] });
      toast.success(`${uploadedMedia.length} file(s) uploaded successfully`);
    }

    setIsUploading(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files);
    }
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Basic Information
        </h3>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="add-name" className="text-sm font-medium">
              Product Name *
            </Label>
            <Input
              id="add-name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="h-10"
              placeholder="Enter product name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="add-price" className="text-sm font-medium">
                Price (₹) *
              </Label>
              <Input
                id="add-price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    price: parseFloat(e.target.value) || 0,
                  })
                }
                className="h-10"
                placeholder="0.00"
                min="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="add-stock" className="text-sm font-medium">
                Stock Quantity *
              </Label>
              <Input
                id="add-stock"
                type="number"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stock: parseInt(e.target.value) || 0,
                  })
                }
                className="h-10"
                placeholder="0"
                min="0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Type */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Product Type
        </h3>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Select Product Type</Label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: 'universal', label: 'Universal Add-on', icon: Wrench, desc: 'Available for all signage kits' },
                { value: 'bump', label: 'Order Bump', icon: Target, desc: 'Upsell product for checkout' },
              ].map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: type.value as any })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.type === type.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <type.icon className="w-6 h-6 text-current" />
                    <div className="text-left">
                      <div className={`font-medium ${formData.type === type.value ? 'text-blue-900' : 'text-gray-900'}`}>
                        {type.label}
                      </div>
                      <div className={`text-xs ${formData.type === type.value ? 'text-blue-600' : 'text-gray-500'}`}>
                        {type.desc}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status & Availability */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Status & Availability
        </h3>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label className="text-sm font-medium">Stock Status</Label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { value: 'in_stock', label: 'In Stock', color: 'bg-green-100 text-green-800 border-green-200' },
                { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
                { value: 'low_stock', label: 'Low Stock', color: 'bg-red-100 text-red-800 border-red-200' },
              ].map((status) => (
                <button
                  key={status.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, stockStatus: status.value as any })}
                  className={`px-3 py-2 text-sm font-medium rounded-md border transition-all ${
                    formData.stockStatus === status.value
                      ? status.color + ' ring-2 ring-offset-2 ring-blue-500'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Product Status</Label>
            <div className="flex gap-2">
              {[
                { value: true, label: 'Active', icon: CheckCircle, desc: 'Available for purchase' },
                { value: false, label: 'Inactive', icon: XCircle, desc: 'Hidden from store' },
              ].map((status) => (
                <button
                  key={status.value.toString()}
                  type="button"
                  onClick={() => setFormData({ ...formData, isActive: status.value })}
                  className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                    formData.isActive === status.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <status.icon className="w-5 h-5 text-current" />
                    <div className="text-left">
                      <div className={`font-medium ${formData.isActive === status.value ? 'text-blue-900' : 'text-gray-900'}`}>
                        {status.label}
                      </div>
                      <div className={`text-xs ${formData.isActive === status.value ? 'text-blue-600' : 'text-gray-500'}`}>
                        {status.desc}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Media Upload */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-orange-600" />
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Media Files</h3>
          </div>
          <span className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded-md">
            {formData.media.length}/10 files
          </span>
        </div>

        {/* Media Grid */}
        {formData.media.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            {formData.media.map((media, idx) => (
              <div key={idx} className="relative group">
                {media.type === 'video' ? (
                  <video
                    src={media.url.startsWith('http') ? media.url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${media.url}`}
                    className="w-full h-32 object-cover rounded-lg border"
                    controls
                  />
                ) : (
                  <Image
                    src={media.url.startsWith('http') ? media.url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${media.url}`}
                    alt={`Media ${idx + 1}`}
                    width={200}
                    height={128}
                    className="w-full h-32 object-cover rounded-lg border"
                    unoptimized={true}
                  />
                )}
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => {
                    setFormData({ ...formData, media: formData.media.filter((_, i) => i !== idx) });
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
                <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {media.type}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Area */}
        {formData.media.length < 10 && (
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
              isDragOver
                ? 'border-primary bg-primary/5'
                : 'border-muted-foreground/25 bg-white hover:bg-gray-50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleClick}
          >
            <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              {isUploading ? (
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              ) : (
                <ImageIcon className="w-8 h-8 text-muted-foreground" />
              )}
            </div>
            <p className="text-base font-medium text-gray-900 mb-1">
              {isUploading ? 'Uploading...' : 'Add media files'}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              Click to browse or drag and drop your files here
            </p>
            <p className="text-xs text-gray-500">
              Supports images (PNG, JPG, WEBP) and videos (MP4, WebM, OGG) up to 80MB each
            </p>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp,video/mp4,video/webm,video/ogg"
          multiple
          onChange={handleFileInputChange}
          className="hidden"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4 border-t">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => setFormData({
            name: '',
            price: 0,
            stock: 0,
            type: 'universal',
            stockStatus: 'in_stock',
            isActive: true,
            media: [],
          })}
        >
          Reset Form
        </Button>
        <Button
          className="flex-1"
          onClick={() => {
            if (!formData.name.trim()) {
              toast.error("Product name is required");
              return;
            }
            if (formData.price <= 0) {
              toast.error("Price must be greater than 0");
              return;
            }
            if (formData.stock < 0) {
              toast.error("Stock cannot be negative");
              return;
            }
            console.log("Creating addon:", formData);
            onSubmit(formData, onSuccess);
          }}
        >
          Create Product
        </Button>
      </div>
    </div>
  );
}

interface AddonRowProps {
  addon: Addon;
  onUpdate: (addon: Addon, onSuccess?: () => void) => void;
  onDelete?: (addonId: number, addonName: string) => void;
}

function AddonRow({ addon, onUpdate, onDelete }: AddonRowProps) {
  const [formData, setFormData] = useState({
    ...addon,
    isActive: addon.isActive ?? true, // Default to true if undefined/null
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/ogg'];
    const allowedExtensions = /\.(jpeg|jpg|png|webp|mp4|webm|ogg)$/i;
    const maxSize = 80 * 1024 * 1024; // 80MB

    // Check MIME type first, then fallback to file extension
    const isValidType = allowedTypes.includes(file.type) || allowedExtensions.test(file.name);

    if (!isValidType) {
      toast.error(`Invalid file type: ${file.type || 'unknown'} for ${file.name}. Please select a valid image or video file (JPEG, PNG, WEBP, MP4, WebM, OGG)`);
      return false;
    }

    if (file.size > maxSize) {
      toast.error('File size must be less than 80MB');
      return false;
    }

    return true;
  };

  const uploadFiles = async (files: File[]): Promise<{ type: string; url: string }[]> => {
    const formDataUpload = new FormData();
    files.forEach(file => formDataUpload.append('media', file));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/addons/upload`, {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Upload failed with status ${response.status}`);
      }

      const result = await response.json();
      return result.media || [];
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`Failed to upload files: ${(error as Error).message}`);
      return [];
    }
  };

  const handleFileSelect = async (files: FileList) => {
    const validFiles = Array.from(files).filter(validateFile);
    if (validFiles.length === 0) return;

    setIsUploading(true);
    const uploadedMedia = await uploadFiles(validFiles);

    if (uploadedMedia.length > 0) {
      setFormData({ ...formData, media: [...(formData.media || []), ...uploadedMedia] });
      toast.success(`${uploadedMedia.length} file(s) uploaded successfully`);
    }

    setIsUploading(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files);
    }
  };

  const getStockStatusDisplay = (stockStatus: string) => {
    switch (stockStatus) {
      case 'in_stock':
        return { label: "In Stock", variant: "default" as const };
      case 'medium':
        return { label: "Medium", variant: "secondary" as const };
      case 'low_stock':
        return { label: "Low Stock", variant: "destructive" as const };
      default:
        return { label: "Unknown", variant: "secondary" as const };
    }
  };

  const status = getStockStatusDisplay(addon.stockStatus);

  return (
    <TableRow>
      <TableCell className="font-medium">{addon.name}</TableCell>
      <TableCell>₹{Number(addon.price).toFixed(2)}</TableCell>
      <TableCell>{addon.stock} units</TableCell>
      <TableCell>
        {addon.media && addon.media.length > 0 ? (
          <div className="flex items-center gap-2">
            {addon.media[0].type === 'image' ? (
              <img
                src={`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5001'}${addon.media[0].url}`}
                alt={`${addon.name} preview`}
                className="w-8 h-8 rounded object-cover border"
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.svg';
                }}
              />
            ) : (
              <div className="w-8 h-8 rounded bg-gray-100 border flex items-center justify-center">
                <Play className="w-3 h-3" />
              </div>
            )}
            <span className="text-sm text-muted-foreground">
              +{addon.media.length - 1} more
            </span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">No media</span>
        )}
      </TableCell>
      <TableCell>
        <Badge variant={status.variant}>{status.label}</Badge>
      </TableCell>
      <TableCell>
        <Badge variant={(addon.isActive ?? true) ? "default" : "secondary"}>
          {(addon.isActive ?? true) ? "Active" : "Inactive"}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <div className="flex gap-2 justify-end">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" title="Edit">
                <Pencil className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] text-black bg-white max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-xl">
                  <Package className="w-5 h-5" />
                  Edit {addon.name}
                </DialogTitle>
                <p className="text-sm text-muted-foreground">
                  Update product details and availability settings
                </p>
              </DialogHeader>

              <div className="space-y-6 mt-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Basic Information
                  </h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium">
                        Product Name *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="h-10"
                        placeholder="Enter product name"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="price" className="text-sm font-medium">
                          Price (₹) *
                        </Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              price: parseFloat(e.target.value) || 0,
                            })
                          }
                          className="h-10"
                          placeholder="0.00"
                          min="0"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="stock" className="text-sm font-medium">
                          Stock Quantity *
                        </Label>
                        <Input
                          id="stock"
                          type="number"
                          value={formData.stock}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              stock: parseInt(e.target.value) || 0,
                            })
                          }
                          className="h-10"
                          placeholder="0"
                          min="0"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status & Availability */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Status & Availability
                  </h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Stock Status</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { value: 'in_stock', label: 'In Stock', color: 'bg-green-100 text-green-800 border-green-200' },
                          { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
                          { value: 'low_stock', label: 'Low Stock', color: 'bg-red-100 text-red-800 border-red-200' },
                        ].map((status) => (
                          <button
                            key={status.value}
                            type="button"
                            onClick={() => setFormData({ ...formData, stockStatus: status.value as any })}
                            className={`px-3 py-2 text-sm font-medium rounded-md border transition-all ${
                              formData.stockStatus === status.value
                                ? status.color + ' ring-2 ring-offset-2 ring-blue-500'
                                : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {status.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Product Status</Label>
                      <div className="flex gap-2">
                        {[
                          { value: true, label: 'Active', icon: CheckCircle, desc: 'Available for purchase' },
                          { value: false, label: 'Inactive', icon: XCircle, desc: 'Hidden from store' },
                        ].map((status) => (
                          <button
                            key={status.value.toString()}
                            type="button"
                            onClick={() => setFormData({ ...formData, isActive: status.value })}
                            className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                              formData.isActive === status.value
                                ? 'border-blue-500 bg-blue-50'
                                : 'border-gray-200 bg-white hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <status.icon className="w-5 h-5 text-current" />
                              <div className="text-left">
                                <div className={`font-medium ${formData.isActive === status.value ? 'text-blue-900' : 'text-gray-900'}`}>
                                  {status.label}
                                </div>
                                <div className={`text-xs ${formData.isActive === status.value ? 'text-blue-600' : 'text-gray-500'}`}>
                                  {status.desc}
                                </div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Type (Read-only) */}
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Product Type
                  </h3>
                  <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <Badge variant={addon.type === 'universal' ? 'default' : 'secondary'} className="capitalize flex items-center gap-1">
                      {addon.type === 'universal' ? (
                        <>
                          <Wrench className="w-3 h-3" />
                          Universal
                        </>
                      ) : (
                        <>
                          <Target className="w-3 h-3" />
                          Order Bump
                        </>
                      )}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {addon.type === 'universal' ? 'Available for all signage kits' : 'Upsell product for checkout'}
                    </span>
                  </div>
                </div>

                {/* Media Upload */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-orange-600" />
                      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Media Files</h3>
                    </div>
                    <span className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded-md">
                      {(formData.media || []).length}/10 files
                    </span>
                  </div>

                  {/* Media Grid */}
                  {(formData.media || []).length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                      {(formData.media || []).map((media, idx) => (
                        <div key={idx} className="relative group">
                          {media.type === 'video' ? (
                            <video
                              src={media.url.startsWith('http') ? media.url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${media.url}`}
                              className="w-full h-32 object-cover rounded-lg border"
                              controls
                            />
                          ) : (
                            <Image
                              src={media.url.startsWith('http') ? media.url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${media.url}`}
                              alt={`Media ${idx + 1}`}
                              width={200}
                              height={128}
                              className="w-full h-32 object-cover rounded-lg border"
                              unoptimized={true}
                            />
                          )}
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => {
                              setFormData({ ...formData, media: (formData.media || []).filter((_, i) => i !== idx) });
                            }}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {media.type}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Upload Area */}
                  {(formData.media || []).length < 10 && (
                    <div
                      className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
                        isDragOver
                          ? 'border-primary bg-primary/5'
                          : 'border-muted-foreground/25 bg-white hover:bg-gray-50'
                      }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={handleClick}
                    >
                      <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                        {isUploading ? (
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        ) : (
                          <ImageIcon className="w-8 h-8 text-muted-foreground" />
                        )}
                      </div>
                      <p className="text-base font-medium text-gray-900 mb-1">
                        {isUploading ? 'Uploading...' : 'Add media files'}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        Click to browse or drag and drop your files here
                      </p>
                      <p className="text-xs text-gray-500">
                        Supports images (PNG, JPG, WEBP) and videos (MP4, WebM, OGG) up to 80MB each
                      </p>
                    </div>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp,video/mp4,video/webm,video/ogg"
                    multiple
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setFormData({
                      ...addon,
                      isActive: addon.isActive ?? true,
                    })}
                  >
                    Reset Changes
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      console.log("Sending formData:", formData);
                      onUpdate(formData, () => setIsDialogOpen(false));
                    }}
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(addon.id, addon.name)}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
