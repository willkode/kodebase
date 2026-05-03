import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowRight, Home } from 'lucide-react';
import { trackEvent } from '@/components/GoogleAnalytics';

export default function PageNotFound() {
    const location = useLocation();
    const pageName = location.pathname.substring(1);

    const { data: authData, isFetched } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                const user = await base44.auth.me();
                return { user, isAuthenticated: true };
            } catch (error) {
                return { user: null, isAuthenticated: false };
            }
        }
    });

    // Track 404 in GA4
    useEffect(() => {
        try {
            trackEvent('page_not_found', {
                page_path: location.pathname,
                page_name: pageName || '(root)',
                event_category: '404_error',
            });
        } catch (_e) { /* non-blocking */ }
    }, [location.pathname, pageName]);
    
    return (
        <div className="min-h-screen bg-[#0a0e17] text-white overflow-hidden flex items-center justify-center p-6">
            {/* Ambient Background */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-500/15 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-2xl w-full relative z-10"
            >
                <div className="text-center space-y-8">
                    {/* 404 Error Code */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="space-y-4"
                    >
                        <div className="text-8xl md:text-9xl font-bold bg-gradient-to-br from-red-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                            404
                        </div>
                        <div className="h-1 w-24 bg-gradient-to-r from-red-500 to-orange-500 mx-auto rounded-full" />
                    </motion.div>
                    
                    {/* Main Message */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white">
                            Page Not Found
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed max-w-md mx-auto">
                            The page <span className="font-semibold text-red-300">"{pageName}"</span> doesn't exist. Let's get you back on track.
                        </p>
                    </motion.div>
                    
                    {/* Admin Note */}
                    {isFetched && authData?.isAuthenticated && authData.user?.role === 'admin' && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="mt-8 p-5 bg-amber-500/15 border border-amber-500/30 rounded-xl"
                        >
                            <div className="flex items-start gap-3">
                                <div className="w-5 h-5 rounded-full bg-amber-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <div className="w-2 h-2 rounded-full bg-amber-400" />
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-amber-300 text-sm">Admin Note</p>
                                    <p className="text-amber-200/80 text-sm leading-relaxed">
                                        This page might not be implemented yet. Ask the AI to build it in the chat.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
                    
                    {/* Action Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="pt-6 flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link to="/" className="flex-1 sm:flex-none">
                            <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-600/40 hover:-translate-y-1 group">
                                <Home className="w-5 h-5 transition-transform group-hover:scale-110" />
                                Go Home
                                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                            </button>
                        </Link>
                        <button 
                            onClick={() => window.history.back()}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-lg border border-white/20 hover:border-white/40 transition-all duration-300"
                        >
                            Go Back
                        </button>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}