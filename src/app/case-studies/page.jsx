"use client";
import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-emerald-200 selection:text-emerald-900 pt-24 flex flex-col">
      <Navbar />

      <Footer />
    </main>
  );
}