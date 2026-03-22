-- ============================================================
-- Political Seed: 20 Israeli-Palestinian topic pairs
-- Wipes ALL existing data and replaces it.
-- ============================================================

-- 1. Clear existing data (order matters for foreign keys)
DELETE FROM votes;
DELETE FROM pairs;
DELETE FROM opinions;

-- 2. Insert 40 opinions (2 per pair)
-- Using a DO block so we can reference IDs easily.
DO $$
DECLARE
  -- Opinion IDs (a = Israeli perspective, b = Palestinian perspective)
  a1  UUID; b1  UUID;
  a2  UUID; b2  UUID;
  a3  UUID; b3  UUID;
  a4  UUID; b4  UUID;
  a5  UUID; b5  UUID;
  a6  UUID; b6  UUID;
  a7  UUID; b7  UUID;
  a8  UUID; b8  UUID;
  a9  UUID; b9  UUID;
  a10 UUID; b10 UUID;
  a11 UUID; b11 UUID;
  a12 UUID; b12 UUID;
  a13 UUID; b13 UUID;
  a14 UUID; b14 UUID;
  a15 UUID; b15 UUID;
  a16 UUID; b16 UUID;
  a17 UUID; b17 UUID;
  a18 UUID; b18 UUID;
  a19 UUID; b19 UUID;
  a20 UUID; b20 UUID;
  -- Pair IDs
  p1  UUID; p2  UUID; p3  UUID; p4  UUID; p5  UUID;
  p6  UUID; p7  UUID; p8  UUID; p9  UUID; p10 UUID;
  p11 UUID; p12 UUID; p13 UUID; p14 UUID; p15 UUID;
  p16 UUID; p17 UUID; p18 UUID; p19 UUID; p20 UUID;

  -- City coordinates for vote distribution
  -- Tel Aviv, Jerusalem, Haifa, Beer Sheva, Eilat, Nazareth, Netanya, Ashkelon, Rishon, Petah Tikva
  cities_lat DOUBLE PRECISION[] := ARRAY[32.0853, 31.7683, 32.7940, 31.2530, 29.5577, 32.6996, 32.3215, 31.6688, 31.9642, 32.0873];
  cities_lng DOUBLE PRECISION[] := ARRAY[34.7818, 35.2137, 34.9896, 34.7915, 34.9519, 35.3035, 34.8532, 34.5743, 34.8048, 34.8878];
BEGIN

  -- ── Pair 1: Jerusalem Status ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Jerusalem should remain the undivided capital of Israel',
     'Jerusalem has been the spiritual and political center of the Jewish people for over 3,000 years. Dividing it again would create security risks and undermine sovereignty.')
  RETURNING id INTO a1;
  INSERT INTO opinions (text, explanation) VALUES
    ('East Jerusalem should be the capital of a Palestinian state',
     'East Jerusalem was occupied in 1967 and is home to over 300,000 Palestinians. International law considers it occupied territory, and Palestinians deserve their capital there.')
  RETURNING id INTO b1;

  -- ── Pair 2: Settlements ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Israeli settlements in the West Bank are a legitimate expression of the Jewish connection to the land',
     'Jews have historical and religious ties to Judea and Samaria going back thousands of years. Building communities there is exercising a right to live on ancestral land.')
  RETURNING id INTO a2;
  INSERT INTO opinions (text, explanation) VALUES
    ('Israeli settlements in the West Bank are illegal and must be dismantled',
     'The Fourth Geneva Convention prohibits an occupying power from transferring its population into occupied territory. Settlements fragment Palestinian land and make a two-state solution nearly impossible.')
  RETURNING id INTO b2;

  -- ── Pair 3: Right of Return ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Palestinian refugees do not have a right to return to Israel proper',
     'Allowing millions of descendants of 1948 refugees to return would demographically end Israel as a Jewish state. Compensation and resettlement in a future Palestinian state is the realistic solution.')
  RETURNING id INTO a3;
  INSERT INTO opinions (text, explanation) VALUES
    ('Palestinian refugees have an inherent right to return to their homeland',
     'UN Resolution 194 supports the right of return. Families were expelled from their homes and villages in 1948 and deserve to go back or receive full compensation.')
  RETURNING id INTO b3;

  -- ── Pair 4: Security Barrier ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The security barrier is necessary to protect Israeli civilians from terrorism',
     'Since the barrier was built, suicide bombings dropped by over 90%. It is a defensive measure that saves lives on both sides.')
  RETURNING id INTO a4;
  INSERT INTO opinions (text, explanation) VALUES
    ('The separation wall is a tool of apartheid and collective punishment',
     'The wall cuts through Palestinian villages, separates farmers from their land, and restricts freedom of movement for millions. The ICJ ruled it illegal in 2004.')
  RETURNING id INTO b4;

  -- ── Pair 5: Two-State Solution ──
  INSERT INTO opinions (text, explanation) VALUES
    ('A two-state solution is the only viable path to peace',
     'Two states for two peoples allows both Israelis and Palestinians to have self-determination, security, and sovereignty within recognized borders.')
  RETURNING id INTO a5;
  INSERT INTO opinions (text, explanation) VALUES
    ('A single democratic state with equal rights for all is the just solution',
     'The two-state solution is dead due to settlements. A single state with equal citizenship for everyone, regardless of religion or ethnicity, is the only way to achieve true justice.')
  RETURNING id INTO b5;

  -- ── Pair 6: Military Service ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Mandatory military service is essential for Israels survival',
     'Israel faces existential threats from multiple directions. Universal conscription ensures the country can defend itself and builds national unity across social divides.')
  RETURNING id INTO a6;
  INSERT INTO opinions (text, explanation) VALUES
    ('Mandatory military service perpetuates the occupation',
     'Forcing 18-year-olds to enforce military rule over Palestinians normalizes the occupation. Conscientious objection should be a protected right.')
  RETURNING id INTO b6;

  -- ── Pair 7: Gaza Blockade ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The blockade on Gaza is a necessary security measure',
     'Hamas has repeatedly fired rockets at Israeli cities and smuggled weapons through open borders. The blockade prevents arms from reaching a hostile regime.')
  RETURNING id INTO a7;
  INSERT INTO opinions (text, explanation) VALUES
    ('The blockade on Gaza is collective punishment of 2 million civilians',
     'The blockade restricts food, medicine, and building materials. Ordinary Gazans pay the price for a conflict they did not choose, creating a humanitarian crisis.')
  RETURNING id INTO b7;

  -- ── Pair 8: Nation-State Law ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The Nation-State Law rightfully defines Israel as the homeland of the Jewish people',
     'Every nation has the right to define its character. The law enshrines what has been true since 1948 and does not diminish individual rights of minorities.')
  RETURNING id INTO a8;
  INSERT INTO opinions (text, explanation) VALUES
    ('The Nation-State Law institutionalizes discrimination against non-Jewish citizens',
     'By declaring only Jews have the right to self-determination in Israel, the law downgrades 20% of citizens to second-class status, including Druze who serve in the military.')
  RETURNING id INTO b8;

  -- ── Pair 9: Temple Mount / Al-Aqsa ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Jews should have the right to pray on the Temple Mount',
     'The Temple Mount is the holiest site in Judaism. Denying Jews the right to pray there while Muslims pray freely is religious discrimination.')
  RETURNING id INTO a9;
  INSERT INTO opinions (text, explanation) VALUES
    ('The status quo at Al-Aqsa must be preserved — it is a Muslim holy site',
     'Al-Aqsa is the third holiest site in Islam. Changing the status quo threatens to ignite a religious war and violates longstanding agreements.')
  RETURNING id INTO b9;

  -- ── Pair 10: Water Rights ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Israel manages water resources efficiently and shares them fairly under the Oslo Accords',
     'Israel is a world leader in water technology and desalination. It provides water to the PA beyond Oslo requirements and has invested billions in infrastructure.')
  RETURNING id INTO a10;
  INSERT INTO opinions (text, explanation) VALUES
    ('Israel controls and restricts Palestinian access to their own water resources',
     'Palestinians in the West Bank receive a fraction of the water per capita that Israeli settlers get. Israel controls the mountain aquifer and limits Palestinian well-drilling.')
  RETURNING id INTO b10;

  -- ── Pair 11: Palestinian Statehood at the UN ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Palestinian statehood should only come through direct negotiations with Israel',
     'Unilateral moves at the UN bypass the negotiation process and create false expectations. A lasting agreement requires both sides at the table.')
  RETURNING id INTO a11;
  INSERT INTO opinions (text, explanation) VALUES
    ('Palestinians have the right to seek international recognition of their state',
     'After decades of failed negotiations, Palestinians have every right to seek recognition at the UN. Over 130 countries already recognize Palestine.')
  RETURNING id INTO b11;

  -- ── Pair 12: Prisoner Releases ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Releasing convicted terrorists in prisoner exchanges endangers Israeli lives',
     'Many released prisoners return to violence. The Gilad Shalit deal released over 1,000 prisoners, some of whom went on to plan further attacks.')
  RETURNING id INTO a12;
  INSERT INTO opinions (text, explanation) VALUES
    ('Palestinian prisoners are political detainees who deserve freedom',
     'Thousands of Palestinians are held in Israeli prisons, many under administrative detention without trial. Resistance to occupation is not terrorism.')
  RETURNING id INTO b12;

  -- ── Pair 13: Israeli Arabs ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Arab citizens of Israel have equal rights and more freedoms than Arabs anywhere in the Middle East',
     'Israeli Arabs vote, serve in the Knesset, sit on the Supreme Court, and have full legal equality. No other Middle Eastern country offers this to minorities.')
  RETURNING id INTO a13;
  INSERT INTO opinions (text, explanation) VALUES
    ('Arab citizens of Israel face systemic discrimination in housing, education, and policing',
     'Arab towns receive less government funding, face discriminatory land policies, and are disproportionately affected by home demolitions. Legal equality does not mean lived equality.')
  RETURNING id INTO b13;

  -- ── Pair 14: BDS Movement ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The BDS movement is antisemitic and delegitimizes Israel',
     'BDS singles out the only Jewish state while ignoring far worse human rights abusers. Its founders have openly called for the elimination of Israel as a Jewish state.')
  RETURNING id INTO a14;
  INSERT INTO opinions (text, explanation) VALUES
    ('BDS is a legitimate nonviolent tool to pressure Israel to end the occupation',
     'Boycotts helped end apartheid in South Africa. BDS targets policies, not people, and is a peaceful way for civil society to demand accountability.')
  RETURNING id INTO b14;

  -- ── Pair 15: Media Coverage ──
  INSERT INTO opinions (text, explanation) VALUES
    ('International media coverage of the conflict is biased against Israel',
     'Media disproportionately covers Palestinian casualties while ignoring Israeli victims of terrorism. Headlines often strip away context about who initiated violence.')
  RETURNING id INTO a15;
  INSERT INTO opinions (text, explanation) VALUES
    ('International media fails to adequately cover Palestinian suffering under occupation',
     'The daily reality of checkpoints, raids, and demolitions rarely makes headlines. Media often frames occupation as a symmetric conflict between two equal sides.')
  RETURNING id INTO b15;

  -- ── Pair 16: Oslo Accords ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The Oslo Accords failed because the Palestinian leadership rejected peace',
     'Israel made significant concessions at Camp David and Taba, but Arafat walked away and the Second Intifada followed. The PA chose violence over statehood.')
  RETURNING id INTO a16;
  INSERT INTO opinions (text, explanation) VALUES
    ('The Oslo Accords failed because Israel never stopped expanding settlements',
     'Settlement population doubled during the Oslo period. Israel used negotiations as cover to create facts on the ground that made a Palestinian state impossible.')
  RETURNING id INTO b16;

  -- ── Pair 17: Hebron ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The Jewish community in Hebron has a right to live there — it is an ancient Jewish city',
     'Jews lived in Hebron for centuries until the 1929 massacre. The Cave of the Patriarchs is the second holiest site in Judaism. Jews returning there is a matter of historical justice.')
  RETURNING id INTO a17;
  INSERT INTO opinions (text, explanation) VALUES
    ('The Israeli military presence in Hebron oppresses 200,000 Palestinians to protect 800 settlers',
     'Entire streets are closed, movement is restricted, and Palestinian shops are shuttered to accommodate a tiny settler population guarded by hundreds of soldiers.')
  RETURNING id INTO b17;

  -- ── Pair 18: Iron Dome ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Iron Dome proves Israel values life — it defends civilians rather than seeking revenge',
     'Israel invests in defense rather than offense. Iron Dome intercepts rockets aimed at cities, saving lives on both sides by reducing pressure for ground operations.')
  RETURNING id INTO a18;
  INSERT INTO opinions (text, explanation) VALUES
    ('Iron Dome creates an asymmetry that allows Israel to bomb Gaza without domestic pressure to stop',
     'When Israeli civilians are protected, there is less urgency to end military operations. Gazans have no equivalent defense and suffer massive civilian casualties.')
  RETURNING id INTO b18;

  -- ── Pair 19: Education ──
  INSERT INTO opinions (text, explanation) VALUES
    ('Palestinian textbooks incite hatred and teach children to reject Israels existence',
     'Studies show PA textbooks glorify martyrdom, erase Israel from maps, and demonize Jews. Peace starts with educating the next generation for coexistence.')
  RETURNING id INTO a19;
  INSERT INTO opinions (text, explanation) VALUES
    ('Israeli textbooks erase Palestinian history and normalize the occupation',
     'Israeli curricula present the Nakba as a war of independence with little acknowledgment of displacement. Palestinian villages are absent from maps taught in schools.')
  RETURNING id INTO b19;

  -- ── Pair 20: Normalization (Abraham Accords) ──
  INSERT INTO opinions (text, explanation) VALUES
    ('The Abraham Accords prove peace is possible without solving the Palestinian issue first',
     'Arab states normalizing ties with Israel shows the region is moving forward. Economic cooperation and shared security interests benefit everyone, including Palestinians eventually.')
  RETURNING id INTO a20;
  INSERT INTO opinions (text, explanation) VALUES
    ('The Abraham Accords betray the Palestinian cause by normalizing occupation',
     'Arab states signed deals for weapons and trade while Palestinians remain under occupation. Normalization removes leverage and signals that Palestinian rights can be ignored.')
  RETURNING id INTO b20;

  -- 3. Create 20 pairs
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a1, b1) RETURNING id INTO p1;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a2, b2) RETURNING id INTO p2;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a3, b3) RETURNING id INTO p3;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a4, b4) RETURNING id INTO p4;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a5, b5) RETURNING id INTO p5;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a6, b6) RETURNING id INTO p6;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a7, b7) RETURNING id INTO p7;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a8, b8) RETURNING id INTO p8;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a9, b9) RETURNING id INTO p9;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a10, b10) RETURNING id INTO p10;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a11, b11) RETURNING id INTO p11;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a12, b12) RETURNING id INTO p12;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a13, b13) RETURNING id INTO p13;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a14, b14) RETURNING id INTO p14;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a15, b15) RETURNING id INTO p15;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a16, b16) RETURNING id INTO p16;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a17, b17) RETURNING id INTO p17;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a18, b18) RETURNING id INTO p18;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a19, b19) RETURNING id INTO p19;
  INSERT INTO pairs (opinion_a_id, opinion_b_id) VALUES (a20, b20) RETURNING id INTO p20;

  -- 4. Insert votes (10-15 per pair, spread across Israeli cities, mixed splits)
  -- Helper: each vote picks a random city + slight jitter for realism

  -- Pair 1: Jerusalem (7-5 split, favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p1, a1, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p1, a1, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p1, a1, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p1, a1, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p1, a1, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p1, a1, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p1, a1, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p1, b1, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p1, b1, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p1, b1, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p1, b1, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p1, b1, 29.5577 + random()*0.05, 34.9519 + random()*0.05);

  -- Pair 2: Settlements (5-8 split, favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p2, a2, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p2, a2, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p2, a2, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p2, a2, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p2, a2, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p2, b2, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p2, b2, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p2, b2, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p2, b2, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p2, b2, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p2, b2, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p2, b2, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p2, b2, 32.3215 + random()*0.05, 34.8532 + random()*0.05);

  -- Pair 3: Right of Return (8-4 split, favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p3, a3, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p3, a3, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p3, a3, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p3, a3, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p3, a3, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p3, a3, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p3, a3, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p3, a3, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p3, b3, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p3, b3, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p3, b3, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p3, b3, 29.5577 + random()*0.05, 34.9519 + random()*0.05);

  -- Pair 4: Security Barrier (6-6 split, even)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p4, a4, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p4, a4, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p4, a4, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p4, a4, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p4, a4, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p4, a4, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p4, b4, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p4, b4, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p4, b4, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p4, b4, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p4, b4, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p4, b4, 31.7683 + random()*0.05, 35.2137 + random()*0.05);

  -- Pair 5: Two-State (6-7 split, slight favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p5, a5, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p5, a5, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p5, a5, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p5, a5, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p5, a5, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p5, a5, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p5, b5, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p5, b5, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p5, b5, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p5, b5, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p5, b5, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p5, b5, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p5, b5, 32.7940 + random()*0.05, 34.9896 + random()*0.05);

  -- Pair 6: Military Service (9-3 split, strong favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p6, a6, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p6, a6, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p6, a6, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p6, a6, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p6, a6, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p6, a6, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p6, a6, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p6, a6, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p6, a6, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p6, b6, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p6, b6, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p6, b6, 31.7683 + random()*0.05, 35.2137 + random()*0.05);

  -- Pair 7: Gaza Blockade (5-7 split, favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p7, a7, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p7, a7, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p7, a7, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p7, a7, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p7, a7, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p7, b7, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p7, b7, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p7, b7, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p7, b7, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p7, b7, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p7, b7, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p7, b7, 31.7683 + random()*0.05, 35.2137 + random()*0.05);

  -- Pair 8: Nation-State Law (6-5 split, slight favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p8, a8, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p8, a8, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p8, a8, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p8, a8, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p8, a8, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p8, a8, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p8, b8, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p8, b8, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p8, b8, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p8, b8, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p8, b8, 32.0853 + random()*0.05, 34.7818 + random()*0.05);

  -- Pair 9: Temple Mount (5-5 split, even)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p9, a9, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p9, a9, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p9, a9, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p9, a9, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p9, a9, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p9, b9, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p9, b9, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p9, b9, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p9, b9, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p9, b9, 31.9642 + random()*0.05, 34.8048 + random()*0.05);

  -- Pair 10: Water Rights (4-8 split, strong favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p10, a10, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p10, a10, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p10, a10, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p10, a10, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p10, b10, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p10, b10, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p10, b10, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p10, b10, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p10, b10, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p10, b10, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p10, b10, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p10, b10, 31.9642 + random()*0.05, 34.8048 + random()*0.05);

  -- Pair 11: UN Statehood (5-6 split, slight favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p11, a11, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p11, a11, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p11, a11, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p11, a11, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p11, a11, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p11, b11, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p11, b11, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p11, b11, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p11, b11, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p11, b11, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p11, b11, 32.0853 + random()*0.05, 34.7818 + random()*0.05);

  -- Pair 12: Prisoners (7-5 split, favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p12, a12, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p12, a12, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p12, a12, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p12, a12, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p12, a12, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p12, a12, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p12, a12, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p12, b12, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p12, b12, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p12, b12, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p12, b12, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p12, b12, 31.7683 + random()*0.05, 35.2137 + random()*0.05);

  -- Pair 13: Israeli Arabs (6-6 split, even)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p13, a13, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p13, a13, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p13, a13, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p13, a13, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p13, a13, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p13, a13, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p13, b13, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p13, b13, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p13, b13, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p13, b13, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p13, b13, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p13, b13, 31.7683 + random()*0.05, 35.2137 + random()*0.05);

  -- Pair 14: BDS (8-5 split, favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p14, a14, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p14, a14, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p14, a14, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p14, a14, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p14, a14, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p14, a14, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p14, a14, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p14, a14, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p14, b14, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p14, b14, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p14, b14, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p14, b14, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p14, b14, 32.7940 + random()*0.05, 34.9896 + random()*0.05);

  -- Pair 15: Media (5-5 split, even)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p15, a15, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p15, a15, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p15, a15, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p15, a15, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p15, a15, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p15, b15, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p15, b15, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p15, b15, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p15, b15, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p15, b15, 32.3215 + random()*0.05, 34.8532 + random()*0.05);

  -- Pair 16: Oslo (7-6 split, slight favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p16, a16, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p16, a16, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p16, a16, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p16, a16, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p16, a16, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p16, a16, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p16, a16, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p16, b16, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p16, b16, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p16, b16, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p16, b16, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p16, b16, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p16, b16, 32.7940 + random()*0.05, 34.9896 + random()*0.05);

  -- Pair 17: Hebron (4-9 split, strong favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p17, a17, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p17, a17, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p17, a17, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p17, a17, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p17, b17, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p17, b17, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p17, b17, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p17, b17, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p17, b17, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p17, b17, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p17, b17, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p17, b17, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p17, b17, 32.3215 + random()*0.05, 34.8532 + random()*0.05);

  -- Pair 18: Iron Dome (7-4 split, favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p18, a18, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p18, a18, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p18, a18, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p18, a18, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p18, a18, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p18, a18, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p18, a18, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p18, b18, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p18, b18, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p18, b18, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p18, b18, 32.0853 + random()*0.05, 34.7818 + random()*0.05);

  -- Pair 19: Education (5-7 split, favor B)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p19, a19, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p19, a19, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p19, a19, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p19, a19, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p19, a19, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p19, b19, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p19, b19, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p19, b19, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p19, b19, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p19, b19, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p19, b19, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p19, b19, 31.7683 + random()*0.05, 35.2137 + random()*0.05);

  -- Pair 20: Abraham Accords (6-5 split, slight favor A)
  INSERT INTO votes (pair_id, picked_opinion_id, lat, lng) VALUES
    (p20, a20, 32.0853 + random()*0.05, 34.7818 + random()*0.05),
    (p20, a20, 31.7683 + random()*0.05, 35.2137 + random()*0.05),
    (p20, a20, 32.7940 + random()*0.05, 34.9896 + random()*0.05),
    (p20, a20, 31.2530 + random()*0.05, 34.7915 + random()*0.05),
    (p20, a20, 32.3215 + random()*0.05, 34.8532 + random()*0.05),
    (p20, a20, 31.9642 + random()*0.05, 34.8048 + random()*0.05),
    (p20, b20, 32.6996 + random()*0.05, 35.3035 + random()*0.05),
    (p20, b20, 31.6688 + random()*0.05, 34.5743 + random()*0.05),
    (p20, b20, 29.5577 + random()*0.05, 34.9519 + random()*0.05),
    (p20, b20, 32.0873 + random()*0.05, 34.8878 + random()*0.05),
    (p20, b20, 32.0853 + random()*0.05, 34.7818 + random()*0.05);

END $$;
