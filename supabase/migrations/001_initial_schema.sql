-- opinions table
CREATE TABLE opinions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- pairs table
CREATE TABLE pairs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  opinion_a_id UUID NOT NULL REFERENCES opinions(id),
  opinion_b_id UUID NOT NULL REFERENCES opinions(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- votes table
CREATE TABLE votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pair_id UUID NOT NULL REFERENCES pairs(id),
  picked_opinion_id UUID NOT NULL REFERENCES opinions(id),
  city TEXT,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- indexes for common queries
CREATE INDEX idx_votes_pair_id ON votes(pair_id);
CREATE INDEX idx_votes_picked_opinion_id ON votes(picked_opinion_id);
CREATE INDEX idx_pairs_opinion_a ON pairs(opinion_a_id);
CREATE INDEX idx_pairs_opinion_b ON pairs(opinion_b_id);

-- Row Level Security (open access for prototype)
ALTER TABLE opinions ENABLE ROW LEVEL SECURITY;
ALTER TABLE pairs ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all reads" ON opinions FOR SELECT USING (true);
CREATE POLICY "Allow all reads" ON pairs FOR SELECT USING (true);
CREATE POLICY "Allow all reads" ON votes FOR SELECT USING (true);
CREATE POLICY "Allow all inserts" ON opinions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all inserts" ON pairs FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all inserts" ON votes FOR INSERT WITH CHECK (true);
