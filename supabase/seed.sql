-- Seed opinions (some with explanations, some without)
INSERT INTO opinions (id, text, explanation) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'Pineapple belongs on pizza', 'The sweet and savory combo is what makes Hawaiian pizza iconic. The acidity of the pineapple cuts through the richness of the cheese.'),
  ('a0000000-0000-0000-0000-000000000002', 'Pineapple does NOT belong on pizza', 'Fruit on pizza ruins the balance of flavors. Pizza is meant to be savory, not a fruit salad.'),
  ('a0000000-0000-0000-0000-000000000003', 'Morning people are more productive', 'Studies show that willpower is highest in the morning. Early risers get things done before distractions pile up.'),
  ('a0000000-0000-0000-0000-000000000004', 'Night owls are more productive', NULL),
  ('a0000000-0000-0000-0000-000000000005', 'Dogs are better pets than cats', 'Dogs are loyal, trainable, and they actually want to spend time with you. They also encourage you to go outside.'),
  ('a0000000-0000-0000-0000-000000000006', 'Cats are better pets than dogs', 'Cats are independent, clean themselves, and don''t need to be walked. Perfect for busy people.'),
  ('a0000000-0000-0000-0000-000000000007', 'Social media does more harm than good', 'It increases anxiety, spreads misinformation, and creates addictive feedback loops designed to exploit human psychology.'),
  ('a0000000-0000-0000-0000-000000000008', 'Social media does more good than harm', NULL),
  ('a0000000-0000-0000-0000-000000000009', 'Remote work is better than office work', 'No commute, flexible schedule, and you can work from anywhere. Productivity actually increases without office distractions.'),
  ('a0000000-0000-0000-0000-000000000010', 'Office work is better than remote work', 'In-person collaboration leads to better ideas. The social aspect of an office is important for mental health and team culture.'),
  ('a0000000-0000-0000-0000-000000000011', 'Books are better than movies', NULL),
  ('a0000000-0000-0000-0000-000000000012', 'Movies are better than books', NULL),
  ('a0000000-0000-0000-0000-000000000013', 'It is okay to recline your seat on a plane', 'The recline button exists for a reason. Airlines designed the seats to recline.'),
  ('a0000000-0000-0000-0000-000000000014', 'You should never recline your seat on a plane', 'Economy seats are already cramped. Reclining invades the already limited space of the person behind you.'),
  ('a0000000-0000-0000-0000-000000000015', 'Homework helps students learn', NULL),
  ('a0000000-0000-0000-0000-000000000016', 'Homework is a waste of time', 'After a full day of school, kids need time to rest, play, and develop social skills. Homework just leads to burnout.'),
  ('a0000000-0000-0000-0000-000000000017', 'AI will create more jobs than it destroys', 'Every technological revolution created more jobs than it eliminated. AI will create entirely new industries we can''t even imagine yet.'),
  ('a0000000-0000-0000-0000-000000000018', 'AI will destroy more jobs than it creates', NULL),
  ('a0000000-0000-0000-0000-000000000019', 'The toilet paper roll should go over', 'The original 1891 patent shows it going over. Case closed.'),
  ('a0000000-0000-0000-0000-000000000020', 'The toilet paper roll should go under', NULL);

-- Seed pairs
INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002'),
  ('a0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000004'),
  ('a0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000006'),
  ('a0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000008'),
  ('a0000000-0000-0000-0000-000000000009', 'a0000000-0000-0000-0000-000000000010'),
  ('a0000000-0000-0000-0000-000000000011', 'a0000000-0000-0000-0000-000000000012'),
  ('a0000000-0000-0000-0000-000000000013', 'a0000000-0000-0000-0000-000000000014'),
  ('a0000000-0000-0000-0000-000000000015', 'a0000000-0000-0000-0000-000000000016'),
  ('a0000000-0000-0000-0000-000000000017', 'a0000000-0000-0000-0000-000000000018'),
  ('a0000000-0000-0000-0000-000000000019', 'a0000000-0000-0000-0000-000000000020');
