-- Affiliate Tracking Schema
-- Core tables for click tracking, conversion attribution, landing pages, and A/B testing

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clicks table: records every inbound click from traffic sources
CREATE TABLE clicks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  click_id VARCHAR(64) NOT NULL UNIQUE,
  visitor_id VARCHAR(64) NOT NULL,
  source VARCHAR(255),
  medium VARCHAR(255),
  campaign VARCHAR(255),
  content VARCHAR(255),
  term VARCHAR(255),
  sub1 VARCHAR(255),
  sub2 VARCHAR(255),
  sub3 VARCHAR(255),
  sub4 VARCHAR(255),
  sub5 VARCHAR(255),
  landing_page VARCHAR(255),
  variant VARCHAR(64),
  offer_id VARCHAR(64),
  network VARCHAR(64),
  user_agent TEXT,
  ip_hash VARCHAR(64),
  referrer TEXT,
  country VARCHAR(2),
  device_type VARCHAR(20),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_clicks_click_id ON clicks(click_id);
CREATE INDEX idx_clicks_visitor_id ON clicks(visitor_id);
CREATE INDEX idx_clicks_created_at ON clicks(created_at);
CREATE INDEX idx_clicks_source_campaign ON clicks(source, campaign);
CREATE INDEX idx_clicks_landing_page ON clicks(landing_page);

-- Conversions table: records postbacks from affiliate networks
CREATE TABLE conversions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  click_id VARCHAR(64) NOT NULL,
  offer_id VARCHAR(64),
  payout DECIMAL(10, 2) NOT NULL DEFAULT 0,
  revenue DECIMAL(10, 2) NOT NULL DEFAULT 0,
  status VARCHAR(20) NOT NULL DEFAULT 'pending',
  network VARCHAR(64),
  transaction_id VARCHAR(255),
  postback_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_conversions_click_id ON conversions(click_id);
CREATE INDEX idx_conversions_status ON conversions(status);
CREATE INDEX idx_conversions_created_at ON conversions(created_at);
CREATE INDEX idx_conversions_offer_id ON conversions(offer_id);

-- Landing pages table: stores landing page configurations
CREATE TABLE landing_pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  template VARCHAR(64) NOT NULL DEFAULT 'default',
  config JSONB NOT NULL DEFAULT '{}',
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_landing_pages_slug ON landing_pages(slug);
CREATE INDEX idx_landing_pages_status ON landing_pages(status);

-- Variants table: A/B test variants for landing pages
CREATE TABLE variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_id UUID NOT NULL REFERENCES landing_pages(id) ON DELETE CASCADE,
  variant_key VARCHAR(64) NOT NULL,
  weight INTEGER NOT NULL DEFAULT 50,
  config JSONB NOT NULL DEFAULT '{}',
  impressions INTEGER NOT NULL DEFAULT 0,
  conversions INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(page_id, variant_key)
);

CREATE INDEX idx_variants_page_id ON variants(page_id);

-- Page views table: lightweight event tracking
CREATE TABLE page_views (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  visitor_id VARCHAR(64) NOT NULL,
  click_id VARCHAR(64),
  page_url VARCHAR(500),
  referrer TEXT,
  user_agent TEXT,
  ip_hash VARCHAR(64),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_page_views_visitor_id ON page_views(visitor_id);
CREATE INDEX idx_page_views_click_id ON page_views(click_id);
CREATE INDEX idx_page_views_created_at ON page_views(created_at);
