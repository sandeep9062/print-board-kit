"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KitEditor } from '@/components/kits/KitEditor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Search, DollarSign, Image as ImageIcon, ListChecks, Save, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks';
import { setSearchTerm } from '../features/categories/categorySlice';
import { useCreateCategoryMutation } from '../features/categories/categoriesApi';
import { Category } from '../types';
import { toast } from 'sonner';

function AddCategoryForm({ onClose }: { onClose: () => void }) {
  const [createCategory] = useCreateCategoryMutation();
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    stickerkit_price: 1400.16,
    standardkit_price: 1680.19,
    premiumkit_price: 1932.22,
    signs: [] as any[],
    media: [] as { type: string; url: string }[],
    isActive: true,
  });
  const [newSign, setNewSign] = useState('');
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
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categories/upload`, {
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

  const handleAddSign = () => {
    if (newSign.trim() && formData.signs.length < 10) {
      setFormData({
        ...formData,
        signs: [...formData.signs, newSign.trim()],
      });
      setNewSign('');
    }
  };

  const handleRemoveSign = (index: number) => {
    setFormData({
      ...formData,
      signs: formData.signs.filter((_, i) => i !== index),
    });
  };

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.industry.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      const newCategory: Omit<Category, 'id'> = {
        ...formData,
        name: formData.name.trim(),
        industry: formData.industry.trim(),
      };

      await createCategory(newCategory).unwrap();
      toast.success(`${formData.name} created successfully`);
      onClose();
    } catch (error) {
      toast.error('Failed to create category');
      const errorMessage = (error as { data?: { message?: string }; message?: string })?.data?.message || (error as Error)?.message || JSON.stringify(error) || 'Unknown error';
      console.error('Create category error:', errorMessage);
    }
  };

  return (
    <>
      <DialogHeader className="pb-2">
        <DialogTitle className="flex  text-black items-center gap-3 text-xl">
          <div className="p-2 text-black bg-white rounded-lg border">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <span>Create New Kit</span>
        </DialogTitle>
        <p className="text-sm text-gray-700 mt-1">
          Add a new signage kit to your collection
        </p>
      </DialogHeader>

      <div className="space-y-8 mt-6">
        {/* Basic Info */}
        <div className="space-y-4">
          <div className="flex text-black items-center gap-2 mb-4">
            <div className="p-1.5 bg-white rounded-md border">
              <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
            </div>
            <h3 className="font-semibold  text-base">Basic Information</h3>
          </div>
          <div className="grid grid-cols-1 text-black md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Kit Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Restaurant Kit"
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Industry *</Label>
              <Input
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                placeholder="e.g., Restaurant"
                className="h-11"
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="space-y-4 text-black">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-white rounded-md border">
              <DollarSign className="w-4 h-4 text-green-600" />
            </div>
            <h3 className="font-semibold text-base">Pricing Configuration</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Sticker Kit Price (₹)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.stickerkit_price}
                onChange={(e) => setFormData({ ...formData, stickerkit_price: parseFloat(e.target.value) || 0 })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Standard Kit Price (₹)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.standardkit_price}
                onChange={(e) => setFormData({ ...formData, standardkit_price: parseFloat(e.target.value) || 0 })}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Premium Kit Price (₹)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.premiumkit_price}
                onChange={(e) => setFormData({ ...formData, premiumkit_price: parseFloat(e.target.value) || 0 })}
                className="h-11"
              />
            </div>
          </div>
        </div>

        {/* Signs */}
        <div className="space-y-4 text-black">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white rounded-md border">
                <ListChecks className="w-4 h-4 text-purple-600" />
              </div>
              <h3 className="font-semibold text-base">Sign Templates</h3>
            </div>
            <span className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded-md">
              {formData.signs.length}/10 signs
            </span>
          </div>

          <div className="space-y-3">
            {formData.signs.map((sign, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-muted/50">
                <span className="text-sm font-mono text-gray-700 bg-white px-2 py-1 rounded-md min-w-[2rem] text-center border">
                  {idx + 1}
                </span>
                <Input
                  value={sign}
                  onChange={(e) => {
                    const newSigns = [...formData.signs];
                    newSigns[idx] = e.target.value;
                    setFormData({ ...formData, signs: newSigns });
                  }}
                  className="flex-1 border-0 bg-white h-9 focus-visible:ring-0"
                  placeholder="Enter sign text..."
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-600 hover:text-red-600 hover:bg-white"
                  onClick={() => handleRemoveSign(idx)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {formData.signs.length < 10 && (
            <div className="flex gap-3 pt-2">
              <Input
                placeholder="Add new sign template..."
                value={newSign}
                onChange={(e) => setNewSign(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSign()}
                className="h-11"
              />
              <Button onClick={handleAddSign} variant="secondary" className="px-6">
                <Plus className="w-4 h-4 mr-2" />
                Add Sign
              </Button>
            </div>
          )}
        </div>

        {/* Media Upload */}
        <div className="space-y-4 text-black">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white rounded-md border">
                <ImageIcon className="w-4 h-4 text-orange-600" />
              </div>
              <h3 className="font-semibold text-base">Media Files</h3>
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

        {/* Status */}
        <div className="space-y-4 text-black">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 bg-white rounded-md border">
              <div className="w-4 h-4 bg-red-600 rounded-sm"></div>
            </div>
            <h3 className="font-semibold text-base">Kit Status</h3>
          </div>
          <div className="flex items-center justify-between p-5 bg-white rounded-xl border border-muted/50">
            <div className="flex-1">
              <p className="font-medium text-gray-900 mb-1">Visibility Settings</p>
              <p className="text-sm text-gray-600">
                {formData.isActive
                  ? 'This kit will be visible to customers in the sales funnel'
                  : 'This kit will be hidden from customers'
                }
              </p>
            </div>
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              className="ml-4"
            />
          </div>
        </div>

        <div className="flex gap-3 text-black pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="flex-1 h-12">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1 h-12">
            <Save className="w-4 h-4 mr-2" />
            Create Kit
          </Button>
        </div>
      </div>
    </>
  );
}

export default function KitManagement() {
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector((state) => state.categories.searchTerm);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Kit Management</h1>
            <p className="text-muted-foreground mt-1">
              Manage your 15 industry kits, pricing, and sign configurations
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add New Kit
              </Button>
            </DialogTrigger>
            {isAddDialogOpen && (
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
                <AddCategoryForm onClose={() => setIsAddDialogOpen(false)} />
              </DialogContent>
            )}
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search kits..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="pl-9"
          />
        </div>

        {/* Kit Grid */}
        <KitEditor />
      </div>
    </DashboardLayout>
  );
}
