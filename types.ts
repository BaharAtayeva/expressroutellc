import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface QuoteRequest {
  origin: string;
  destination: string;
  weight: number;
  dimensions: string;
  type: string;
  notes: string;
}

export interface QuoteResponse {
  estimatedCost: string;
  estimatedTime: string;
  recommendedService: string;
  analysis: string;
}