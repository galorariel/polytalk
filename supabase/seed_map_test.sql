-- Test votes with Israeli locations for the pineapple pizza pair
-- Pair: opinion_a (pineapple belongs) vs opinion_b (pineapple does NOT belong)
-- Run after the main seed.sql

-- Get the pair ID for the pineapple pizza pair
-- opinion_a_id = a0000000-0000-0000-0000-000000000001
-- opinion_b_id = a0000000-0000-0000-0000-000000000002

DO $$
DECLARE
  v_pair_id UUID;
  oa UUID := 'a0000000-0000-0000-0000-000000000001';
  ob UUID := 'a0000000-0000-0000-0000-000000000002';
BEGIN
  SELECT id INTO v_pair_id FROM pairs
    WHERE opinion_a_id = oa AND opinion_b_id = ob
    LIMIT 1;

  -- Tel Aviv area (mix of votes)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, oa, 32.0853, 34.7818),
    (v_pair_id, ob, 32.0900, 34.7750),
    (v_pair_id, oa, 32.0730, 34.7690),
    (v_pair_id, ob, 32.0810, 34.7920),
    (v_pair_id, oa, 32.0650, 34.7710);

  -- Jerusalem (mostly against pineapple)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, ob, 31.7683, 35.2137),
    (v_pair_id, ob, 31.7800, 35.2200),
    (v_pair_id, ob, 31.7590, 35.2050),
    (v_pair_id, oa, 31.7720, 35.2300);

  -- Haifa (mostly for pineapple)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, oa, 32.7940, 34.9896),
    (v_pair_id, oa, 32.8030, 34.9800),
    (v_pair_id, oa, 32.7850, 35.0000),
    (v_pair_id, ob, 32.7900, 34.9950);

  -- Beer Sheva
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, ob, 31.2530, 34.7915),
    (v_pair_id, oa, 31.2600, 34.8000),
    (v_pair_id, ob, 31.2450, 34.7850);

  -- Eilat
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, oa, 29.5577, 34.9519),
    (v_pair_id, oa, 29.5500, 34.9600);

  -- Netanya
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, ob, 32.3215, 34.8532),
    (v_pair_id, oa, 32.3300, 34.8600);

  -- Nazareth
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, ob, 32.6996, 35.3035),
    (v_pair_id, oa, 32.7050, 35.2950);

  -- Ashdod
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (v_pair_id, oa, 31.8040, 34.6550),
    (v_pair_id, ob, 31.8100, 34.6500);

END $$;
