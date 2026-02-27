import { useState, useRef } from 'react';
import { useQuery, useMutation, useAction } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';
import { toast } from 'sonner';
import { ScanResults } from './ScanResults';
import { ScanHistory } from './ScanHistory';

export function Dashboard() {
  const { t, language, setLanguage } = useLanguage();
  const currentProfile = useQuery(api.profiles.getCurrentProfile);
  const userStats = useQuery(api.userStats.getUserStats);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [cropType, setCropType] = useState('rice');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const generateUploadUrl = useMutation(api.scans.generateUploadUrl);
  const processImageScan = useAction(api.scans.processImageScan);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setScanResult(null);
    }
  };

  const handleScan = async () => {
    if (!selectedImage) {
      toast.error('Please select an image first');
      return;
    }

    setIsScanning(true);
    try {
      // Generate upload URL
      const uploadUrl = await generateUploadUrl();

      // Upload image
      const result = await fetch(uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': selectedImage.type },
        body: selectedImage,
      });

      if (!result.ok) {
        throw new Error('Failed to upload image');
      }

      const { storageId } = await result.json();

      // Process the scan
      const scanResult = await processImageScan({
        imageId: storageId,
        cropType,
      });

      setScanResult(scanResult);
      toast.success('Scan completed successfully!');
    } catch (error) {
      toast.error('Failed to process scan');
      console.error(error);
    } finally {
      setIsScanning(false);
    }
  };

  const cropTypes = [
    { value: 'rice', label: t('rice') },
    { value: 'wheat', label: t('wheat') },
    { value: 'cotton', label: t('cotton') },
    { value: 'tomato', label: t('tomato') },
    { value: 'potato', label: t('potato') },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-green-800">
            {t('welcome')}, {currentProfile?.profile?.name}!
          </h1>
          <p className="text-gray-600 mt-1">
            AI-powered crop disease detection at your fingertips
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'english' | 'telugu')}
            className="px-3 py-1 border border-gray-300 rounded-md text-sm"
          >
            <option value="english">English</option>
            <option value="telugu">తెలుగు</option>
          </select>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <span className="text-2xl">📊</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('totalScans')}</p>
              <p className="text-2xl font-bold text-gray-900">
                {userStats?.totalScans || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <span className="text-2xl">🌱</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('healthyCrops')}</p>
              <p className="text-2xl font-bold text-green-600">
                {userStats?.healthyScans || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <span className="text-2xl">🦠</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{t('diseasedCrops')}</p>
              <p className="text-2xl font-bold text-red-600">
                {userStats?.diseasedScans || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            {t('uploadImage')}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('selectCropType')}
              </label>
              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {cropTypes.map((crop) => (
                  <option key={crop.value} value={crop.value}>
                    {crop.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageSelect}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors"
              >
                {selectedImage ? (
                  <div>
                    <img
                      src={URL.createObjectURL(selectedImage)}
                      alt="Selected crop"
                      className="w-32 h-32 object-cover mx-auto rounded-lg mb-2"
                    />
                    <p className="text-sm text-gray-600">{selectedImage.name}</p>
                  </div>
                ) : (
                  <div>
                    <span className="text-4xl mb-2 block">📷</span>
                    <p className="text-gray-600">{t('selectImage')}</p>
                  </div>
                )}
              </button>
            </div>

            <button
              onClick={handleScan}
              disabled={!selectedImage || isScanning}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isScanning ? t('scanning') : t('scanImage')}
            </button>
          </div>

          {scanResult && <ScanResults result={scanResult} />}
        </div>

        {/* Scan History */}
        <ScanHistory />
      </div>
    </div>
  );
}
