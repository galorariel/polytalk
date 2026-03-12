-- 400 votes with locations across Israel for all 10 seed pairs

DO $$
DECLARE
  pairs UUID[];
  oa UUID[] := ARRAY[
    'a0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000003',
    'a0000000-0000-0000-0000-000000000005',
    'a0000000-0000-0000-0000-000000000007',
    'a0000000-0000-0000-0000-000000000009',
    'a0000000-0000-0000-0000-000000000011',
    'a0000000-0000-0000-0000-000000000013',
    'a0000000-0000-0000-0000-000000000015',
    'a0000000-0000-0000-0000-000000000017',
    'a0000000-0000-0000-0000-000000000019'
  ];
  ob UUID[] := ARRAY[
    'a0000000-0000-0000-0000-000000000002',
    'a0000000-0000-0000-0000-000000000004',
    'a0000000-0000-0000-0000-000000000006',
    'a0000000-0000-0000-0000-000000000008',
    'a0000000-0000-0000-0000-000000000010',
    'a0000000-0000-0000-0000-000000000012',
    'a0000000-0000-0000-0000-000000000014',
    'a0000000-0000-0000-0000-000000000016',
    'a0000000-0000-0000-0000-000000000018',
    'a0000000-0000-0000-0000-000000000020'
  ];
  p UUID;
  i INT;
  j INT;
  -- 20 Israeli locations: cities and towns across the country
  lats DOUBLE PRECISION[] := ARRAY[
    32.0853,  -- Tel Aviv
    31.7683,  -- Jerusalem
    32.7940,  -- Haifa
    31.2530,  -- Beer Sheva
    29.5577,  -- Eilat
    32.3215,  -- Netanya
    32.6996,  -- Nazareth
    31.8040,  -- Ashdod
    31.6693,  -- Ashkelon
    32.1633,  -- Petah Tikva
    32.0190,  -- Rishon LeZion
    32.4340,  -- Herzliya
    31.9500,  -- Rehovot
    32.9234,  -- Akko
    31.3100,  -- Arad
    32.1877,  -- Ramat Gan
    33.2085,  -- Nahariya
    30.6080,  -- Mitzpe Ramon
    32.5640,  -- Zichron Yaakov
    31.0461   -- Dimona
  ];
  lngs DOUBLE PRECISION[] := ARRAY[
    34.7818,  -- Tel Aviv
    35.2137,  -- Jerusalem
    34.9896,  -- Haifa
    34.7915,  -- Beer Sheva
    34.9519,  -- Eilat
    34.8532,  -- Netanya
    35.3035,  -- Nazareth
    34.6550,  -- Ashdod
    34.5715,  -- Ashkelon
    34.8878,  -- Petah Tikva
    34.7498,  -- Rishon LeZion
    34.8461,  -- Herzliya
    34.8100,  -- Rehovot
    35.0764,  -- Akko
    35.2130,  -- Arad
    34.8100,  -- Ramat Gan
    35.0980,  -- Nahariya
    34.8015,  -- Mitzpe Ramon
    34.9530,  -- Zichron Yaakov
    35.0320   -- Dimona
  ];
  loc_count INT := 20;
  loc_idx INT;
  pick UUID;
  jitter_lat DOUBLE PRECISION;
  jitter_lng DOUBLE PRECISION;
BEGIN
  -- Collect pair IDs in order
  pairs := ARRAY[]::UUID[];
  FOR i IN 1..10 LOOP
    SELECT id INTO p FROM pairs
      WHERE opinion_a_id = oa[i] AND opinion_b_id = ob[i]
      LIMIT 1;
    pairs := array_append(pairs, p);
  END LOOP;

  -- Generate 400 votes: 40 per pair
  FOR i IN 1..10 LOOP
    FOR j IN 1..40 LOOP
      -- Cycle through locations with some spread
      loc_idx := ((j - 1) % loc_count) + 1;

      -- Add small random jitter so pins don't stack exactly
      jitter_lat := (random() - 0.5) * 0.1;
      jitter_lng := (random() - 0.5) * 0.1;

      -- Alternate opinions with some randomness (~55% A, 45% B)
      IF random() < 0.55 THEN
        pick := oa[i];
      ELSE
        pick := ob[i];
      END IF;

      INSERT INTO votes (pair_id, picked_opinion_id, lat, lng)
      VALUES (
        pairs[i],
        pick,
        lats[loc_idx] + jitter_lat,
        lngs[loc_idx] + jitter_lng
      );
    END LOOP;
  END LOOP;
END $$;
