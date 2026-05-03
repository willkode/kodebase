import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, RotateCw, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'nl', name: 'Dutch' },
  { code: 'pl', name: 'Polish' },
  { code: 'sv', name: 'Swedish' },
  { code: 'da', name: 'Danish' },
  { code: 'no', name: 'Norwegian' },
  { code: 'cs', name: 'Czech' },
  { code: 'ja', name: 'Japanese' },
  { code: 'zh-CN', name: 'Chinese (Simplified)' },
  { code: 'zh-TW', name: 'Chinese (Traditional)' },
  { code: 'ko', name: 'Korean' },
  { code: 'th', name: 'Thai' },
  { code: 'vi', name: 'Vietnamese' },
  { code: 'id', name: 'Indonesian' },
  { code: 'ar', name: 'Arabic' },
  { code: 'he', name: 'Hebrew' },
  { code: 'tr', name: 'Turkish' },
  { code: 'hi', name: 'Hindi' },
];

const TEST_KEYS = ['common.home', 'common.about', 'common.services', 'common.contact', 'common.login', 'common.signup', 'common.logout', 'common.save', 'common.cancel', 'common.delete', 'common.edit'];

export default function I18nTest() {
  const { i18n } = useTranslation();
  const [testResults, setTestResults] = useState(null);

  const runTests = async () => {
    const results = {};
    for (const lang of LANGUAGES) {
      await i18n.changeLanguage(lang.code);
      const translations = i18n.getResourceBundle(lang.code, 'translation');
      const loaded = TEST_KEYS.map((key) => {
        const parts = key.split('.');
        let value = translations;
        for (const part of parts) {
          value = value?.[part];
        }
        return { key, value: value || null };
      });
      const passCount = loaded.filter((t) => t.value).length;
      results[lang.code] = {
        name: lang.name,
        total: TEST_KEYS.length,
        passed: passCount,
        failed: TEST_KEYS.length - passCount,
        translations: loaded,
      };
    }
    setTestResults(results);
  };

  const summary = useMemo(() => {
    if (!testResults) return null;
    const totalLangs = Object.keys(testResults).length;
    const allPassing = Object.values(testResults).every((r) => r.failed === 0);
    const totalTranslations = Object.values(testResults).reduce((sum, r) => sum + r.passed, 0);
    return { totalLangs, allPassing, totalTranslations };
  }, [testResults]);

  return (
    <div className="bg-[#0a0e17] min-h-screen py-12">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white">i18n Language Test</h1>
          <Button
            onClick={runTests}
            className="bg-red-600 hover:bg-red-500 text-white inline-flex items-center gap-2"
          >
            <RotateCw className="w-4 h-4" />
            Test All Languages
          </Button>
        </div>

        {summary && (
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-6 mb-8">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-gray-400 text-sm">Total Languages</div>
                <div className="text-2xl font-bold text-white">{summary.totalLangs}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Status</div>
                <div className={`text-2xl font-bold ${summary.allPassing ? 'text-green-500' : 'text-yellow-500'}`}>
                  {summary.allPassing ? '✓ All Passing' : '⚠ Issues Found'}
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Translations Loaded</div>
                <div className="text-2xl font-bold text-white">{summary.totalTranslations}</div>
              </div>
            </div>
          </div>
        )}

        {testResults && (
          <div className="space-y-4">
            {LANGUAGES.map((lang) => {
              const result = testResults[lang.code];
              const passed = result.failed === 0;
              return (
                <div
                  key={lang.code}
                  className="bg-[#161b22] border border-gray-800 rounded-lg p-5 hover:border-gray-700 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-bold">{result.name}</h3>
                      <p className="text-gray-500 text-sm">Code: {lang.code}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className={`text-sm font-semibold ${passed ? 'text-green-500' : 'text-red-500'}`}>
                          {result.passed}/{result.total}
                        </div>
                        <div className="text-xs text-gray-500">Translations</div>
                      </div>
                      {passed ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  </div>

                  {result.failed > 0 && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded p-3">
                      <p className="text-xs text-red-400 mb-2 font-semibold">Missing translations:</p>
                      <div className="space-y-1">
                        {result.translations
                          .filter((t) => !t.value)
                          .map((t) => (
                            <div key={t.key} className="text-xs text-red-300">
                              • {t.key}
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {passed && (
                    <div className="text-xs text-gray-500">
                      {result.translations.map((t) => `${t.key}: "${t.value}"`).join(' • ')}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {!testResults && (
          <div className="bg-[#161b22] border border-gray-800 rounded-xl p-12 text-center">
            <p className="text-gray-400 mb-6">Click the button above to test all 23 languages and verify translations are loading correctly.</p>
            <p className="text-xs text-gray-500">This will cycle through each language and validate that core translation keys are present.</p>
          </div>
        )}
      </div>
    </div>
  );
}