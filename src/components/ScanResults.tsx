import { useLanguage } from '../contexts/LanguageContext';

interface ScanResultsProps {
  result: {
    diseaseName: string;
    confidence: number;
    severity: 'Low' | 'Medium' | 'High';
    pesticide: string;
    prevention: string;
    isHealthy: boolean;
  };
}

export function ScanResults({ result }: ScanResultsProps) {
  const { t } = useLanguage();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low': return 'text-yellow-600 bg-yellow-100';
      case 'Medium': return 'text-orange-600 bg-orange-100';
      case 'High': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        {t('scanResults')}
      </h3>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">{t('diseaseName')}:</span>
          <span className={`font-semibold ${result.isHealthy ? 'text-green-600' : 'text-red-600'}`}>
            {result.diseaseName}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">{t('confidence')}:</span>
          <span className="font-semibold text-blue-600">
            {(result.confidence * 100).toFixed(1)}%
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-700">{t('severity')}:</span>
          <span className={`px-2 py-1 rounded-full text-sm font-medium ${getSeverityColor(result.severity)}`}>
            {t(result.severity.toLowerCase())}
          </span>
        </div>

        <div className="pt-2 border-t border-gray-200">
          <div className="mb-3">
            <h4 className="font-medium text-gray-700 mb-1">{t('recommendedTreatment')}:</h4>
            <p className="text-sm text-gray-600">{result.pesticide}</p>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-1">{t('preventionTips')}:</h4>
            <p className="text-sm text-gray-600">{result.prevention}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
