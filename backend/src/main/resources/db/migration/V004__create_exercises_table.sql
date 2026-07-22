CREATE TABLE exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    muscle_group VARCHAR(30) NOT NULL,
    equipment VARCHAR(30) NOT NULL DEFAULT 'NONE',
    difficulty VARCHAR(20) NOT NULL DEFAULT 'BEGINNER',
    video_url VARCHAR(500),
    image_url VARCHAR(500),
    is_custom BOOLEAN NOT NULL DEFAULT FALSE,
    created_by UUID REFERENCES personal_trainers(id),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_exercises_muscle_group ON exercises(muscle_group);
CREATE INDEX idx_exercises_equipment ON exercises(equipment);
CREATE INDEX idx_exercises_difficulty ON exercises(difficulty);
CREATE INDEX idx_exercises_created_by ON exercises(created_by);
