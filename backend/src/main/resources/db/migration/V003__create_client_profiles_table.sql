CREATE TABLE client_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id),
    trainer_id UUID REFERENCES personal_trainers(id),
    birth_date DATE,
    gender VARCHAR(20),
    height NUMERIC(5,2),
    weight NUMERIC(5,2),
    health_notes TEXT,
    goal VARCHAR(20) NOT NULL DEFAULT 'GENERAL',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_client_profiles_trainer_id ON client_profiles(trainer_id);
CREATE INDEX idx_client_profiles_user_id ON client_profiles(user_id);
CREATE INDEX idx_client_profiles_goal ON client_profiles(goal);
