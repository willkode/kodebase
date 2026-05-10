import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, UploadCloud, FileText, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import { promptPackages } from '@/lib/promptPackages';
import SEO from '@/components/SEO';

export default function AdminPromptPackages() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [assets, setAssets] = useState([]);
  const [loadingAssets, setLoadingAssets] = useState(true);
  const [uploadingSlug, setUploadingSlug] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const me = await base44.auth.me();
        setUser(me);
        if (me?.role !== 'admin') {
          navigate('/');
          return;
        }
        await loadAssets();
      } catch (_e) {
        navigate('/');
      } finally {
        setAuthLoading(false);
      }
    })();
  }, []);

  const loadAssets = async () => {
    setLoadingAssets(true);
    const list = await base44.entities.PromptPackageAsset.list();
    setAssets(list);
    setLoadingAssets(false);
  };

  const getAsset = (slug) => assets.find((a) => a.package_slug === slug);

  const handleUpload = async (pkg, file) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setErrors((e) => ({ ...e, [pkg.slug]: 'File must be a PDF' }));
      return;
    }

    setUploadingSlug(pkg.slug);
    setErrors((e) => ({ ...e, [pkg.slug]: null }));

    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });

      const existing = getAsset(pkg.slug);
      if (existing) {
        await base44.entities.PromptPackageAsset.update(existing.id, {
          pdf_uri: file_uri,
          pdf_filename: file.name,
          package_name: pkg.name,
        });
      } else {
        await base44.entities.PromptPackageAsset.create({
          package_slug: pkg.slug,
          package_name: pkg.name,
          pdf_uri: file_uri,
          pdf_filename: file.name,
        });
      }

      await loadAssets();
    } catch (err) {
      setErrors((e) => ({ ...e, [pkg.slug]: err.message || 'Upload failed' }));
    } finally {
      setUploadingSlug(null);
    }
  };

  const handleRemove = async (pkg) => {
    const existing = getAsset(pkg.slug);
    if (!existing) return;
    if (!window.confirm(`Remove the PDF for ${pkg.name}? Buyers will no longer be able to download it.`)) return;
    await base44.entities.PromptPackageAsset.delete(existing.id);
    await loadAssets();
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-red-500" />
      </div>
    );
  }

  return (
    <>
      <SEO pageName="AdminPromptPackages" title="Admin · Prompt Package PDFs" noindex />
      <div className="min-h-screen bg-[#0a0e17] text-white pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="mb-10">
            <h1 className="text-3xl font-bold mb-2">Prompt Package PDFs</h1>
            <p className="text-gray-400 text-sm">
              Upload a PDF for each prompt package. Buyers (DIY purchases only) will get a signed download link
              on the payment success page and via the confirmation email. PDFs are stored privately and links expire after 5 minutes.
            </p>
          </div>

          {loadingAssets ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
            </div>
          ) : (
            <div className="space-y-4">
              {promptPackages.map((pkg) => {
                const asset = getAsset(pkg.slug);
                const isUploading = uploadingSlug === pkg.slug;
                const error = errors[pkg.slug];
                return (
                  <div
                    key={pkg.slug}
                    className="bg-[#111827] border border-gray-800 rounded-xl p-6"
                  >
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex-1 min-w-[240px]">
                        <h3 className="text-lg font-semibold text-white mb-1">{pkg.name}</h3>
                        <p className="text-xs text-gray-500 mb-2">slug: {pkg.slug}</p>
                        {asset ? (
                          <div className="flex items-center gap-2 text-sm text-green-400">
                            <CheckCircle2 className="w-4 h-4" />
                            <FileText className="w-4 h-4" />
                            <span className="text-gray-300">{asset.pdf_filename || 'PDF uploaded'}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-sm text-yellow-400">
                            <AlertCircle className="w-4 h-4" />
                            <span>No PDF uploaded yet</span>
                          </div>
                        )}
                        {error && (
                          <p className="text-red-400 text-xs mt-2">{error}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer">
                          <Input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            disabled={isUploading}
                            onChange={(e) => handleUpload(pkg, e.target.files?.[0])}
                          />
                          <span
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${
                              isUploading
                                ? 'bg-gray-700 text-gray-300 cursor-wait'
                                : 'bg-red-600 hover:bg-red-700 text-white'
                            }`}
                          >
                            {isUploading ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <UploadCloud className="w-4 h-4" />
                            )}
                            {asset ? 'Replace PDF' : 'Upload PDF'}
                          </span>
                        </label>
                        {asset && (
                          <Button
                            type="button"
                            onClick={() => handleRemove(pkg)}
                            className="bg-transparent border border-gray-700 text-gray-300 hover:bg-white/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pro bundle note */}
          <div className="mt-8 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 text-sm text-blue-200">
            <strong>Note:</strong> Buyers of <em>Kode Marketing Engine Pro</em> will automatically receive all
            four individual engine PDFs (Social, Email, SMS, Blog). You don't need to upload a separate "Pro" PDF
            — the Pro slot is optional and not used for delivery.
          </div>
        </div>
      </div>
    </>
  );
}