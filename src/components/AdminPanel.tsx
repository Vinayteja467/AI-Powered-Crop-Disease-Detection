import { useState } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { useLanguage } from '../contexts/LanguageContext';
import { UserManagement } from './admin/UserManagement';
import { DiseaseManagement } from './admin/DiseaseManagement';
import { ScanAnalytics } from './admin/ScanAnalytics';

type AdminTab = 'overview' | 'users' | 'diseases' | 'scans';

export function AdminPanel() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const adminStats = useQuery(api.admin.getAdminStats);

  const tabs = [
    { id: 'overview' as AdminTab, label: 'Overview', icon: '📊' },
    { id: 'users' as AdminTab, label: t('userManagement'), icon: '👥' },
    { id: 'diseases' as AdminTab, label: t('diseaseManagement'), icon: '🦠' },
    { id: 'scans' as AdminTab, label: t('scanAnalytics'), icon: '📈' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-green-800">
          {t('adminPanel')}
        </h1>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <span className="text-2xl">👥</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {adminStats?.totalUsers || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <span className="text-2xl">🌾</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Farmers</p>
                    <p className="text-2xl font-bold text-green-600">
                      {adminStats?.totalFarmers || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <span className="text-2xl">📊</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Scans</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {adminStats?.totalScans || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <span className="text-2xl">🌱</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Healthy Scans</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {adminStats?.healthyScans || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 rounded-lg p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <span className="text-2xl">🦠</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Diseased Scans</p>
                    <p className="text-2xl font-bold text-red-600">
                      {adminStats?.diseasedScans || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-lg p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <span className="text-2xl">🦠</span>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Diseases</p>
                    <p className="text-2xl font-bold text-indigo-600">
                      {adminStats?.totalDiseases || 0}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'diseases' && <DiseaseManagement />}
          {activeTab === 'scans' && <ScanAnalytics />}
        </div>
      </div>
    </div>
  );
}
