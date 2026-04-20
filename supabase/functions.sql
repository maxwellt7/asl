-- RPC function to atomically increment variant conversions
CREATE OR REPLACE FUNCTION increment_variant_conversions(
  p_page_id UUID,
  p_variant_key VARCHAR(64)
) RETURNS void AS $$
BEGIN
  UPDATE variants
  SET conversions = conversions + 1,
      updated_at = NOW()
  WHERE page_id = p_page_id
    AND variant_key = p_variant_key;
END;
$$ LANGUAGE plpgsql;

-- RPC function to atomically increment variant impressions
CREATE OR REPLACE FUNCTION increment_variant_impressions(
  p_page_id UUID,
  p_variant_key VARCHAR(64)
) RETURNS void AS $$
BEGIN
  UPDATE variants
  SET impressions = impressions + 1,
      updated_at = NOW()
  WHERE page_id = p_page_id
    AND variant_key = p_variant_key;
END;
$$ LANGUAGE plpgsql;
