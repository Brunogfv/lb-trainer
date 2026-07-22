CREATE TABLE progress_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES client_profiles(id),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    weight NUMERIC(5,2),
    chest NUMERIC(5,2),
    waist NUMERIC(5,2),
    hip NUMERIC(5,2),
    arm NUMERIC(5,2),
    thigh NUMERIC(5,2),
    photo_url VARCHAR(500),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_progress_records_client_id ON progress_records(client_id);
CREATE INDEX idx_progress_records_date ON progress_records(date);
