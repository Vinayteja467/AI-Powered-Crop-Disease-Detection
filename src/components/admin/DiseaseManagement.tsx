import { useState } from 'react';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../../convex/_generated/api';
import { useLanguage } from '../../contexts/LanguageContext';
import { toast } from 'sonner';

export function DiseaseManagement() {
  const { t } = useLanguage();
  const diseases = useQuery(api.diseases.getAllDiseases);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDisease, setEditingDisease] = useState<any>(null);

  const createDisease = useMutation(api.diseases.createDisease);
  const updateDisease = useMutation(api.diseases.updateDisease);
  const deleteDisease = useMutation(api.diseases.deleteDisease);

  const [formData, setFormData] = useState({
    name: '',
    nameInTelugu: '',
    symptoms: '',
    symptomsInTelugu: '',
    pesticide: '',
    pesticideInTelugu: '',
    prevention: '',
    preventionInTelugu: '',
    cropType: 'rice',
  });

  const resetForm = () => {
    setFormData({
      name: '',
      nameInTelugu: '',
      symptoms: '',
      symptomsInTelugu: '',
      pesticide: '',
      pesticideInTelugu: '',
      prevention: '',
      preventionInTelugu: '',
      cropType: 'rice',
    });
    setShowAddForm(false);
    setEditingDisease(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingDisease) {
        await updateDisease({
          diseaseId: editingDisease._id,
          ...formData,
        });
        toast.success('Disease updated successfully!');
      } else {
        await createDisease(formData);
        toast.success('Disease added successfully!');
      }
      resetForm();
    } catch (error) {
      toast.error('Failed to save disease');
      console.error(error);
    }
  };

  const handleEdit = (disease: any) => {
    setFormData({
      name: disease.name,
      nameInTelugu: disease.nameInTelugu || '',
      symptoms: disease.symptoms,
      symptomsInTelugu: disease.symptomsInTelugu || '',
      pesticide: disease.pesticide,
      pesticideInTelugu: disease.pesticideInTelugu || '',
      prevention: disease.prevention,
      preventionInTelugu: disease.preventionInTelugu || '',
      cropType: disease.cropType,
    });
    setEditingDisease(disease);
    setShowAddForm(true);
  };

  const handleDelete = async (diseaseId: any) => {
    if (confirm('Are you sure you want to delete this disease?')) {
      try {
        await deleteDisease({ diseaseId });
        toast.success('Disease deleted successfully!');
      } catch (error) {
        toast.error('Failed to delete disease');
        console.error(error);
      }
    }
  };

  if (!diseases) {
    return <div className="animate-pulse h-64 bg-gray-200 rounded"></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">
          {t('diseaseManagement')}
        </h3>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          {t('addDisease')}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h4 className="text-lg font-medium text-gray-800 mb-4">
            {editingDisease ? t('editDisease') : t('addDisease')}
          </h4>
          
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Disease Name (English) *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Disease Name (Telugu)
              </label>
              <input
                type="text"
                value={formData.nameInTelugu}
                onChange={(e) => setFormData({ ...formData, nameInTelugu: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('cropType')} *
              </label>
              <select
                value={formData.cropType}
                onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              >
                <option value="rice">Rice</option>
                <option value="wheat">Wheat</option>
                <option value="cotton">Cotton</option>
                <option value="tomato">Tomato</option>
                <option value="potato">Potato</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('symptoms')} (English) *
              </label>
              <textarea
                value={formData.symptoms}
                onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={3}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('symptoms')} (Telugu)
              </label>
              <textarea
                value={formData.symptomsInTelugu}
                onChange={(e) => setFormData({ ...formData, symptomsInTelugu: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={3}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('pesticide')} (English) *
              </label>
              <textarea
                value={formData.pesticide}
                onChange={(e) => setFormData({ ...formData, pesticide: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={2}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('pesticide')} (Telugu)
              </label>
              <textarea
                value={formData.pesticideInTelugu}
                onChange={(e) => setFormData({ ...formData, pesticideInTelugu: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={2}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('prevention')} (English) *
              </label>
              <textarea
                value={formData.prevention}
                onChange={(e) => setFormData({ ...formData, prevention: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={3}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('prevention')} (Telugu)
              </label>
              <textarea
                value={formData.preventionInTelugu}
                onChange={(e) => setFormData({ ...formData, preventionInTelugu: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                rows={3}
              />
            </div>

            <div className="md:col-span-2 flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
              >
                {editingDisease ? 'Update' : 'Add'} Disease
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Diseases List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Disease Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Crop Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Symptoms
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {diseases.map((disease) => (
              <tr key={disease._id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {disease.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {disease.cropType}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                  {disease.symptoms}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleEdit(disease)}
                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(disease._id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
