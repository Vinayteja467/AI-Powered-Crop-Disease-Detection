import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';

export function ScanHistory() {
  const { t } = useLanguage();
  const scans = useQuery(api.scans.getUserScans);

  if (!scans) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          {t('scanHistory')}
        </h2>
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {t('scanHistory')}
      </h2>

      {scans.length === 0 ? (
        <div className="text-center py-8">
          <span className="text-4xl mb-2 block">📋</span>
          <p className="text-gray-600 mb-1">{t('noScansYet')}</p>
          <p className="text-sm text-gray-500">{t('startByUploading')}</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {scans.map((scan) => (
            <div key={scan._id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
              <img
                src={scan.imageUrl || ''}
                alt="Scanned crop"
                className="w-12 h-12 object-cover rounded"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {scan.diseaseName}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(scan._creationTime).toLocaleDateString()} • {scan.cropType}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-blue-600">
                  {(scan.confidence * 100).toFixed(0)}%
                </p>
                <span className={`inline-block w-2 h-2 rounded-full ${
                  scan.isHealthy ? 'bg-green-500' : 'bg-red-500'
                }`}></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
