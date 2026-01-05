"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Category } from "@/app/types";
import {
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
  useUpdateCategorySignsMutation,
  useDeleteCategoryMutation,
} from "@/app/features/categories/categoriesApi";
import { useAppSelector } from "@/app/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Pencil,
  DollarSign,
  Image as ImageIcon,
  ListChecks,
  Save,
  X,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

interface CategoryCardProps {
  category: Category;
  onEdit: (category: Category) => void;
  onDelete: (categoryId: string) => void;
}

function CategoryCard({ category, onEdit, onDelete }: CategoryCardProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const handleEditSave = async (updatedCategory: Category) => {
    await onEdit(updatedCategory);
    setIsEditDialogOpen(false);
  };

  return (
    <Card className="group hover:border-primary/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{category.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{category.industry}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant={category.isActive ? "default" : "secondary"}>
              {category.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Category Media */}
        {category.media && category.media.length > 0 && category.media[0].url !== "/placeholder.svg" && (
          <div className="relative">
            {category.media[0].type === 'video' ? (
              <video
                src={
                  category.media[0].url.startsWith("http")
                    ? category.media[0].url
                    : `${process.env.NEXT_PUBLIC_BACKEND_URL}${category.media[0].url}`
                }
                className="w-full h-32 object-cover rounded-lg border"
                muted
              />
            ) : (
              <Image
                src={
                  category.media[0].url.startsWith("http")
                    ? category.media[0].url
                    : `${process.env.NEXT_PUBLIC_BACKEND_URL}${category.media[0].url}`
                }
                alt={category.name}
                width={400}
                height={192}
                className="w-full h-32 object-cover rounded-lg border"
                unoptimized={process.env.NEXT_PUBLIC_BACKEND_URL?.includes("localhost") || false}
              />
            )}
            {category.media.length > 1 && (
              <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                +{category.media.length - 1}
              </div>
            )}
          </div>
        )}


        <div className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground">Sticker</p>
            <p className="font-semibold">₹{category.stickerkit_price.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Standard</p>
            <p className="font-semibold">₹{category.standardkit_price.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Premium</p>
            <p className="font-semibold">₹{category.premiumkit_price.toFixed(2)}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-muted-foreground mb-2">
            Signs ({category.signs.length})
          </p>
          <div className="flex flex-wrap gap-1">
            {category.signs.slice(0, 3).map((sign, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {sign.sign_text}
              </Badge>
            ))}
            {category.signs.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{category.signs.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1">
                <Pencil className="w-4 h-4 mr-2" />
                Edit Category
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
              <CategoryEditForm
                category={category}
                onSave={handleEditSave}
                onCancel={() => setIsEditDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="flex-1">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete the "{category.name}" kit and all its associated data including signs and media files. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onDelete(category.id)}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                  Delete Kit
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}

interface CategoryEditFormProps {
  category: Category;
  onSave: (category: Category) => void;
  onCancel?: () => void;
}

function CategoryEditForm({ category, onSave, onCancel }: CategoryEditFormProps) {
  const [formData, setFormData] = useState(category);
  const [newSign, setNewSign] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [dragOverSignIndex, setDragOverSignIndex] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const signFileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const validateFile = (file: File): boolean => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/ogg'];
    const maxSize = 80 * 1024 * 1024; // 80MB

    if (!allowedTypes.includes(file.type)) {
      toast.error('Please select a valid image or video file');
      return false;
    }

    if (file.size > maxSize) {
      toast.error('File size must be less than 80MB');
      return false;
    }

    return true;
  };

  const uploadFiles = async (files: FileList): Promise<{ type: string; url: string }[]> => {
    const formData = new FormData();
    Array.from(files).forEach(file => formData.append('media', file));

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/categories/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      return result.media || [];
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload files');
      return [];
    }
  };

  const handleFileSelect = async (files: FileList) => {
    const validFiles = Array.from(files).filter(validateFile);
    if (validFiles.length === 0) return;

    setIsUploading(true);
    const uploadedMedia = await uploadFiles(files);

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
      const newSignObj = {
        id: Date.now(), // temporary id for new signs
        category_id: category.id,
        sign_text: newSign.trim(),
        stickerkit_price: 50.16,
        standardkit_price: 60.19,
        premiumkit_price: 69.22,
        media: [],
        is_active: true,
      };
      setFormData({
        ...formData,
        signs: [...formData.signs, newSignObj],
      });
      setNewSign("");
    }
  };

  const handleRemoveSign = (index: number) => {
    setFormData({
      ...formData,
      signs: formData.signs.filter((_, i) => i !== index),
    });
  };

  const handleSignFileSelect = async (files: FileList, signIndex: number) => {
    const validFiles = Array.from(files).filter(validateFile);
    if (validFiles.length === 0) return;

    setIsUploading(true);
    const uploadedMedia = await uploadFiles(files);

    if (uploadedMedia.length > 0) {
      const newSigns = [...formData.signs];
      newSigns[signIndex] = {
        ...newSigns[signIndex],
        media: [...(newSigns[signIndex].media || []), ...uploadedMedia]
      };
      setFormData({ ...formData, signs: newSigns });
      toast.success(`${uploadedMedia.length} file(s) uploaded to sign successfully`);
    }

    setIsUploading(false);
  };

  const handleSignDragOver = (e: React.DragEvent, signIndex: number) => {
    e.preventDefault();
    setDragOverSignIndex(signIndex);
  };

  const handleSignDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOverSignIndex(null);
  };

  const handleSignDrop = (e: React.DragEvent, signIndex: number) => {
    e.preventDefault();
    setDragOverSignIndex(null);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleSignFileSelect(files, signIndex);
    }
  };

  const handleSignFileInputChange = (e: React.ChangeEvent<HTMLInputElement>, signIndex: number) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleSignFileSelect(files, signIndex);
    }
  };

  const handleSignMediaClick = (signIndex: number) => {
    const inputRef = signFileInputRefs.current[signIndex];
    if (inputRef) {
      inputRef.click();
    }
  };

  const handleSave = () => {
    onSave(formData);
  };

  return (
    <>
      <DialogHeader className="pb-2 bg-white">
        <DialogTitle className="flex bg-white text-black items-center gap-3 text-xl">
          <div className="p-2 text-black bg-white rounded-lg border">
            <Pencil className="w-6 h-6 text-primary" />
          </div>
          <span>Edit Category</span>
        </DialogTitle>
        <p className="text-sm text-gray-700 mt-1">
          Modify the {category.name} "configuration" and settings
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
          <div className="grid grid-cols-1 text-black gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Category Name *</Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g., Restaurant Kit"
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Industry *</Label>
              <Input
                value={formData.industry}
                onChange={(e) =>
                  setFormData({ ...formData, industry: e.target.value })
                }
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
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    stickerkit_price: parseFloat(e.target.value) || 0,
                  })
                }
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Standard Kit Price (₹)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.standardkit_price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    standardkit_price: parseFloat(e.target.value) || 0,
                  })
                }
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium">Premium Kit Price (₹)</Label>
              <Input
                type="number"
                step="0.01"
                value={formData.premiumkit_price}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    premiumkit_price: parseFloat(e.target.value) || 0,
                  })
                }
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

          <div className="space-y-4">
            {formData.signs.map((sign, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 border border-muted/50 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-gray-700 bg-gray-100 px-3 py-1 rounded-md">
                    Sign #{idx + 1}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-gray-600 hover:text-red-600 hover:bg-white"
                    onClick={() => handleRemoveSign(idx)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-600">Sign Text</Label>
                    <Input
                      value={sign.sign_text}
                      onChange={(e) => {
                        const newSigns = [...formData.signs];
                        newSigns[idx] = { ...newSigns[idx], sign_text: e.target.value };
                        setFormData({ ...formData, signs: newSigns });
                      }}
                      className="h-9"
                      placeholder="Enter sign text..."
                    />
                  </div>



                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-600">Sticker Price (₹)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={sign.stickerkit_price || ''}
                      onChange={(e) => {
                        const newSigns = [...formData.signs];
                        newSigns[idx] = { ...newSigns[idx], stickerkit_price: parseFloat(e.target.value) || 0 };
                        setFormData({ ...formData, signs: newSigns });
                      }}
                      className="h-9"
                      placeholder="0.00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-600">Standard Price (₹)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={sign.standardkit_price || ''}
                      onChange={(e) => {
                        const newSigns = [...formData.signs];
                        newSigns[idx] = { ...newSigns[idx], standardkit_price: parseFloat(e.target.value) || 0 };
                        setFormData({ ...formData, signs: newSigns });
                      }}
                      className="h-9"
                      placeholder="0.00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-medium text-gray-600">Premium Price (₹)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={sign.premiumkit_price || ''}
                      onChange={(e) => {
                        const newSigns = [...formData.signs];
                        newSigns[idx] = { ...newSigns[idx], premiumkit_price: parseFloat(e.target.value) || 0 };
                        setFormData({ ...formData, signs: newSigns });
                      }}
                      className="h-9"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-medium text-gray-600">Media Files</Label>
                  <div className="flex flex-wrap gap-2">
                    {sign.media && sign.media.length > 0 ? (
                      sign.media.map((media, mediaIdx) => (
                        <div key={mediaIdx} className="relative group">
                          {media.type === 'video' ? (
                            <video
                              src={media.url.startsWith('http') ? media.url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${media.url}`}
                              className="w-16 h-16 object-cover rounded border"
                              muted
                            />
                          ) : (
                            <Image
                              src={media.url.startsWith('http') ? media.url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${media.url}`}
                              alt={`Media ${mediaIdx + 1}`}
                              width={64}
                              height={64}
                              className="w-16 h-16 object-cover rounded border"
                              unoptimized={true}
                            />
                          )}
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute -top-2 -right-2 h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => {
                              const newSigns = [...formData.signs];
                              const newMedia = newSigns[idx].media.filter((_, i) => i !== mediaIdx);
                              newSigns[idx] = { ...newSigns[idx], media: newMedia };
                              setFormData({ ...formData, signs: newSigns });
                            }}
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-gray-500 italic">No media files</div>
                    )}
                  </div>

                  {/* Sign Media Upload Area */}
                  <div
                    className={`border border-dashed rounded-lg p-4 text-center transition-colors cursor-pointer ${
                      dragOverSignIndex === idx
                        ? 'border-primary bg-primary/5'
                        : 'border-muted-foreground/25 bg-gray-50 hover:bg-gray-100'
                    }`}
                    onDragOver={(e) => handleSignDragOver(e, idx)}
                    onDragLeave={handleSignDragLeave}
                    onDrop={(e) => handleSignDrop(e, idx)}
                    onClick={() => handleSignMediaClick(idx)}
                  >
                    <div className="mx-auto w-8 h-8 bg-muted rounded-full flex items-center justify-center mb-2">
                      <ImageIcon className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-gray-600">
                      Drop files here or click to upload
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Images & videos up to 80MB
                    </p>
                  </div>

                  <input
                    ref={(el) => {
                      signFileInputRefs.current[idx] = el;
                    }}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp,video/mp4,video/webm,video/ogg"
                    multiple
                    onChange={(e) => handleSignFileInputChange(e, idx)}
                    className="hidden"
                  />
                </div>
              </div>
            ))}
          </div>

          {formData.signs.length < 10 && (
            <div className="flex gap-3 pt-2">
              <Input
                placeholder="Add new sign template..."
                value={newSign}
                onChange={(e) => setNewSign(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddSign()}
                className="h-11"
              />
              <Button
                onClick={handleAddSign}
                variant="secondary"
                className="px-6"
              >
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
              <p className="font-medium text-gray-900 mb-1">
                Visibility Settings
              </p>
              <p className="text-sm text-gray-600">
                {formData.isActive
                  ? "This kit will be visible to customers in the sales funnel"
                  : "This kit will be hidden from customers"}
              </p>
            </div>
            <Switch
              checked={formData.isActive}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, isActive: checked })
              }
              className="ml-4"
            />
          </div>
        </div>

        <div className="flex gap-3 text-black pt-4 border-t">
          <Button variant="outline" onClick={onCancel} className="flex-1 h-12">
            Cancel
          </Button>
          <Button onClick={handleSave} className="flex-1 h-12">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </>
  );
}

export function KitEditor() {
  const { data: categories = [], isLoading, error } = useGetCategoriesQuery();

  console.log(categories, "data-check");
  const [updateCategory] = useUpdateCategoryMutation();
  const [updateCategorySigns] = useUpdateCategorySignsMutation();
  const [deleteCategory] = useDeleteCategoryMutation();
  const searchTerm = useAppSelector((state) => state.categories.searchTerm);

  // Filter categories based on search term
  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditCategory = async (updatedCategory: Category) => {
    try {
      // Update category data first
      await updateCategory(updatedCategory).unwrap();

      // Then update signs
      await updateCategorySigns({
        id: updatedCategory.id,
        signs: updatedCategory.signs,
      }).unwrap();

      toast.success(`${updatedCategory.name} updated successfully`);
    } catch (error) {
      toast.error("Failed to update category");
      const errorMessage =
        (error as any)?.data?.message ||
        (error as any)?.message ||
        JSON.stringify(error) ||
        "Unknown error";
      console.error("Update category error:", errorMessage);
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    try {
      await deleteCategory(categoryId).unwrap();
      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error("Failed to delete category");
      const errorMessage =
        (error as any)?.data?.message ||
        (error as any)?.message ||
        JSON.stringify(error) ||
        "Unknown error";
      console.error("Delete category error:", errorMessage);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-muted-foreground">Loading categories...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-destructive">Error loading categories</div>
      </div>
    );
  }

  const displayCategories = filteredCategories;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {displayCategories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onEdit={handleEditCategory}
          onDelete={handleDeleteCategory}
        />
      ))}
    </div>
  );
}
