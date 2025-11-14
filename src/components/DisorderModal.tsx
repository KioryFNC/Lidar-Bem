'use client';

import { X, Heart, Shield, Zap } from 'lucide-react';
import { MentalDisorder } from '@/lib/types';

interface DisorderModalProps {
  disorder: MentalDisorder | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DisorderModal({ disorder, isOpen, onClose }: DisorderModalProps) {
  if (!isOpen || !disorder) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold text-gray-900">{disorder.name}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
            >
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="p-8">
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {disorder.description}
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sintomas */}
            <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Heart className="h-6 w-6 text-red-500 mr-3" />
                Sintomas Comuns
              </h3>
              <ul className="space-y-3">
                {disorder.symptoms.map((symptom, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dicas */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Shield className="h-6 w-6 text-green-500 mr-3" />
                Como Ajudar
              </h3>
              <ul className="space-y-3">
                {disorder.tips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recursos */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Zap className="h-6 w-6 text-blue-500 mr-3" />
                Recursos de Tratamento
              </h3>
              <ul className="space-y-3">
                {disorder.resources.map((resource, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{resource}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}