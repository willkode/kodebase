import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Shield, ChevronRight, Zap, Eye, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#0a0e17]">
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-[120px] z-[2]" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-[150px] z-[2]" />

      <div className="relative z-10 container mx-auto px-6 flex items-center min-h-[80vh]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-16">
          
          {/* Left — Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs uppercase tracking-wider font-bold text-red-400 border border-red-500/30 bg-red-500/5 rounded-full mb-6">
                Learn from the Expert
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="text-white">Build Smarter with</span>
              <br />
              <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                Will Kode
              </span>
            </motion.h1>

            <motion.p
              className="text-gray-300 text-lg max-w-lg leading-relaxed mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Master app development with AI-powered tools, expert guidance, and proven strategies from 30+ years of hands-on experience.
            </motion.p>

            <motion.div
              className="space-y-4 mb-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-lg">30</span>
                </div>
                <div>
                  <div className="text-white font-semibold">Years Software Development</div>
                  <div className="text-gray-400 text-sm">Building enterprise & consumer apps</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-500 rounded-lg flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">8 Years Cyber Security</div>
                  <div className="text-gray-400 text-sm">Protecting systems & securing data</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-500 rounded-lg flex items-center justify-center shrink-0">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">16 Years Digital Marketing</div>
                  <div className="text-gray-400 text-sm">Growing brands & scaling products</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <Link to={createPageUrl("Resources")}>
                <Button className="bg-red-600 hover:bg-red-500 text-white px-8 py-6 text-base font-bold rounded-lg">
                  Start Learning
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to={createPageUrl("About")}>
                <Button
                  variant="outline"
                  className="border-gray-700 bg-transparent text-white hover:bg-white/5 hover:text-white px-8 py-6 text-base rounded-lg"
                >
                  About Will
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Right — Profile Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
              <img
                src="https://media.base44.com/images/public/6929fb00a7a87c74088419c3/281bc35c0_1939ee83c_Gemini_Generated_Image_7at8du7at8du7at8.png"
                alt="Will Kode"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f1923] to-transparent z-10" />
    </section>
  );
}