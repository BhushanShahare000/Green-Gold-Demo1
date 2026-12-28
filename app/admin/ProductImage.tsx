import { Upload } from 'lucide-react';
import { useAdmin } from './actions';

// Keep upload progress in the parent so saving waits for the final image URL.
export default function ProductImage({
  label = 'Product image',
  image,
  onChange,
  uploadingImage,
  setUploadingImage,
}: {
  label?: string;
  image: string;
  onChange: (url: string) => void;
  uploadingImage: boolean;
  setUploadingImage: (active: boolean) => void;
}) {
  const { notify: showToast } = useAdmin();
  // The protected upload route validates the selected file.
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success && data.url) {
        onChange(data.url);
        showToast('success', 'Image uploaded');
      } else {
        showToast('error', data.message || 'Failed to upload image');
      }
    } catch {
      showToast('error', 'Network error uploading image');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };
  return (
    <div className="sm:col-span-2 space-y-2">
      <label className="block font-bold text-stone-700">{label} (Upload or URL)</label>
      <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-[#d8c7a3] bg-[#f7f2e8]/60">
        <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#d8c7a3] bg-white flex-shrink-0">
          <img
            src={image || '/images/products/chandan-pouch.jpg'}
            alt={label + ' preview'}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0 space-y-1.5">
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16271b] text-[#f5dfb0] text-xs font-bold cursor-pointer hover:bg-[#1e3525] transition-colors">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploadingImage ? 'Uploading...' : 'Upload Image File'}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageUpload}
              disabled={uploadingImage}
              className="hidden"
            />
          </label>
          <p className="text-[10px] text-[#4a574d]">JPG, PNG or WebP · up to 5 MB</p>
        </div>
      </div>
      <input
        type="text"
        aria-label={label + ' URL'}
        value={image}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/products/uploads/..."
        className="w-full px-3 py-2 rounded-xl border border-[#d8c7a3] focus:outline-none focus:border-amber-500"
      />
    </div>
  );
}
