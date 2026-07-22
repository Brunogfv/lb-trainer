CREATE TABLE personal_trainers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id),
    cref VARCHAR(20) NOT NULL UNIQUE,
    specialization VARCHAR(100),
    bio TEXT,
    experience_years INTEGER DEFAULT 0,
    plan VARCHAR(20) NOT NULL DEFAULT 'FREE',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_personal_trainers_user_id ON personal_trainers(user_id);
CREATE INDEX idx_personal_trainers_cref ON personal_trainers(cref);
