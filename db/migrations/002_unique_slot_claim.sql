CREATE UNIQUE INDEX one_claim_per_slot ON holds (slot_id) WHERE status IN ('active', 'confirmed');
