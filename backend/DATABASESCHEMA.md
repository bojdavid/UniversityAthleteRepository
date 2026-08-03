/*==============================================================
  DIGITAL REPOSITORY FOR STUDENT ATHLETE PROFILES
  PART 1 - FOUNDATION SCHEMA
==============================================================*/

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";



/*==============================================================
  ENUMS
==============================================================*/

CREATE TYPE user_role AS ENUM (
    'ATHLETE',
    'COACH',
    'ADMIN'
);

CREATE TYPE verification_status AS ENUM (
    'PENDING',
    'APPROVED',
    'REJECTED'
);

CREATE TYPE gender_type AS ENUM (
    'MALE',
    'FEMALE'
);

CREATE TYPE account_status AS ENUM (
    'ACTIVE',
    'INACTIVE',
    'SUSPENDED'
);



/*==============================================================
  USERS
==============================================================*/

CREATE TABLE users (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    other_name VARCHAR(100),

    email VARCHAR(255) NOT NULL UNIQUE,

    phone_number VARCHAR(20) UNIQUE,

    password_hash TEXT NOT NULL,

    role user_role NOT NULL,

    profile_photo TEXT,

    account_status account_status
        DEFAULT 'ACTIVE',

    email_verified BOOLEAN
        DEFAULT FALSE,

    is_active BOOLEAN
        DEFAULT TRUE,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);



COMMENT ON TABLE users IS
'Stores authentication information for all users.';

COMMENT ON COLUMN users.role IS
'ATHLETE | COACH | ADMIN';



/*==============================================================
  FACULTIES
==============================================================*/

CREATE TABLE faculties (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    name VARCHAR(200)
        NOT NULL
        UNIQUE,

    code VARCHAR(20)
        UNIQUE,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);



/*==============================================================
  DEPARTMENTS
==============================================================*/

CREATE TABLE departments (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    faculty_id UUID NOT NULL,

    name VARCHAR(200)
        NOT NULL,

    code VARCHAR(20),

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_department_faculty
        FOREIGN KEY (faculty_id)
        REFERENCES faculties(id)
        ON DELETE CASCADE
);



CREATE UNIQUE INDEX uq_department_faculty
ON departments(faculty_id, name);



/*==============================================================
  SPORTS
==============================================================*/

CREATE TABLE sports (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    name VARCHAR(150)
        NOT NULL
        UNIQUE,

    description TEXT,

    is_active BOOLEAN
        DEFAULT TRUE,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);



/*==============================================================
  COACH PROFILES
==============================================================*/

CREATE TABLE coach_profiles (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL UNIQUE,

    sport_id UUID NOT NULL UNIQUE,

    staff_id VARCHAR(100),

    biography TEXT,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_coach_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_coach_sport
        FOREIGN KEY(sport_id)
        REFERENCES sports(id)
        ON DELETE RESTRICT
);



COMMENT ON TABLE coach_profiles IS
'Each sport has one active coach in the MVP.';



/*==============================================================
  ADMIN PROFILES
==============================================================*/

CREATE TABLE admin_profiles (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL UNIQUE,

    staff_id VARCHAR(100),

    position VARCHAR(150),

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_admin_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);



/*==============================================================
  ATHLETE PROFILES
==============================================================*/

CREATE TABLE athlete_profiles (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL UNIQUE,

    matric_number VARCHAR(100)
        NOT NULL
        UNIQUE,

    faculty_id UUID NOT NULL,

    department_id UUID NOT NULL,

    sport_id UUID NOT NULL,

    year_of_entry INTEGER NOT NULL,

    gender gender_type,

    date_of_birth DATE,

    biography TEXT,

    verification_status verification_status
        DEFAULT 'PENDING',

    verified_by UUID,

    verified_at TIMESTAMP,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_athlete_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_athlete_faculty
        FOREIGN KEY(faculty_id)
        REFERENCES faculties(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_athlete_department
        FOREIGN KEY(department_id)
        REFERENCES departments(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_athlete_sport
        FOREIGN KEY(sport_id)
        REFERENCES sports(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_verified_by
        FOREIGN KEY(verified_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);



COMMENT ON COLUMN athlete_profiles.verification_status IS
'Approval status assigned by a Sports Administrator.';



/*==============================================================
  REFRESH TOKENS
==============================================================*/

CREATE TABLE refresh_tokens (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    user_id UUID NOT NULL,

    token_hash TEXT NOT NULL,

    expires_at TIMESTAMP NOT NULL,

    revoked BOOLEAN DEFAULT FALSE,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_refresh_user
        FOREIGN KEY(user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);



/*==============================================================
  INDEXES
==============================================================*/

CREATE INDEX idx_users_email
ON users(email);

CREATE INDEX idx_users_role
ON users(role);

CREATE INDEX idx_users_phone
ON users(phone_number);

CREATE INDEX idx_athlete_sport
ON athlete_profiles(sport_id);

CREATE INDEX idx_athlete_faculty
ON athlete_profiles(faculty_id);

CREATE INDEX idx_athlete_department
ON athlete_profiles(department_id);

CREATE INDEX idx_athlete_verification
ON athlete_profiles(verification_status);

CREATE INDEX idx_refresh_user
ON refresh_tokens(user_id);

CREATE INDEX idx_refresh_expires
ON refresh_tokens(expires_at);



/*==============================================================
  UPDATED_AT TRIGGER
==============================================================*/

CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS
$$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$
LANGUAGE plpgsql;



CREATE TRIGGER trg_users_updated
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_faculties_updated
BEFORE UPDATE ON faculties
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_departments_updated
BEFORE UPDATE ON departments
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_sports_updated
BEFORE UPDATE ON sports
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_athletes_updated
BEFORE UPDATE ON athlete_profiles
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_coaches_updated
BEFORE UPDATE ON coach_profiles
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_admins_updated
BEFORE UPDATE ON admin_profiles
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();


/*==============================================================
  DIGITAL REPOSITORY FOR STUDENT ATHLETE PROFILES
  PART 2A - LOOKUP TABLES & JUNCTION TABLES
==============================================================*/


/*==============================================================
  COMPETITION LEVELS
==============================================================*/

CREATE TABLE competition_levels (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    name VARCHAR(100) NOT NULL UNIQUE,

    description TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL
);

COMMENT ON TABLE competition_levels IS
'Defines the level of a sporting competition.';



/*==============================================================
  COMPETITION CATEGORIES
==============================================================*/

CREATE TABLE competition_categories (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    name VARCHAR(100) NOT NULL UNIQUE,

    description TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL
);

COMMENT ON TABLE competition_categories IS
'Defines the type/category of competition.';



/*==============================================================
  ACHIEVEMENT TYPES
==============================================================*/

CREATE TABLE achievement_types (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    name VARCHAR(120) NOT NULL UNIQUE,

    description TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL
);

COMMENT ON TABLE achievement_types IS
'Lookup table for medals, awards and recognitions.';



/*==============================================================
  DOCUMENT TYPES
==============================================================*/

CREATE TABLE document_types (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    name VARCHAR(120) NOT NULL UNIQUE,

    description TEXT,

    is_required BOOLEAN NOT NULL DEFAULT FALSE,

    is_public BOOLEAN NOT NULL DEFAULT FALSE,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL
);

COMMENT ON TABLE document_types IS
'Lookup table describing athlete document classifications.';



/*==============================================================
  COACH ↔ SPORTS
==============================================================*/

CREATE TABLE coach_sports (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    coach_profile_id UUID NOT NULL,

    sport_id UUID NOT NULL,

    is_primary BOOLEAN NOT NULL DEFAULT FALSE,

    assigned_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    removed_at TIMESTAMP NULL,

    assigned_by UUID,

    notes TEXT,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL,

    CONSTRAINT fk_coach_sports_coach
        FOREIGN KEY (coach_profile_id)
        REFERENCES coach_profiles(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_coach_sports_sport
        FOREIGN KEY (sport_id)
        REFERENCES sports(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_coach_sports_assigned_by
        FOREIGN KEY (assigned_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);

COMMENT ON TABLE coach_sports IS
'Allows one coach to manage multiple sports and supports future assistant coaches.';

CREATE UNIQUE INDEX uq_coach_sport
ON coach_sports(coach_profile_id, sport_id)
WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX uq_primary_coach_per_sport
ON coach_sports(sport_id)
WHERE is_primary = TRUE
AND deleted_at IS NULL;



/*==============================================================
  ATHLETE ↔ SPORTS
==============================================================*/

CREATE TABLE athlete_sports (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    athlete_profile_id UUID NOT NULL,

    sport_id UUID NOT NULL,

    is_primary BOOLEAN NOT NULL DEFAULT TRUE,

    jersey_number VARCHAR(20),

    joined_at DATE NOT NULL,

    left_at DATE,

    created_by UUID,

    remarks TEXT,

    metadata JSONB DEFAULT '{}'::jsonb,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL,

    CONSTRAINT fk_athlete_sports_athlete
        FOREIGN KEY (athlete_profile_id)
        REFERENCES athlete_profiles(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_athlete_sports_sport
        FOREIGN KEY (sport_id)
        REFERENCES sports(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_athlete_sports_creator
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);

COMMENT ON TABLE athlete_sports IS
'Maintains the complete sporting history of an athlete.';

CREATE UNIQUE INDEX uq_athlete_sport
ON athlete_sports(athlete_profile_id, sport_id)
WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX uq_primary_sport_per_athlete
ON athlete_sports(athlete_profile_id)
WHERE is_primary = TRUE
AND deleted_at IS NULL;



/*==============================================================
  INDEXES
==============================================================*/

CREATE INDEX idx_competition_levels_name
ON competition_levels(name);

CREATE INDEX idx_competition_categories_name
ON competition_categories(name);

CREATE INDEX idx_achievement_types_name
ON achievement_types(name);

CREATE INDEX idx_document_types_name
ON document_types(name);

CREATE INDEX idx_coach_sports_coach
ON coach_sports(coach_profile_id);

CREATE INDEX idx_coach_sports_sport
ON coach_sports(sport_id);

CREATE INDEX idx_athlete_sports_athlete
ON athlete_sports(athlete_profile_id);

CREATE INDEX idx_athlete_sports_sport
ON athlete_sports(sport_id);



/*==============================================================
  UPDATED_AT TRIGGERS
==============================================================*/

CREATE TRIGGER trg_competition_levels_updated
BEFORE UPDATE ON competition_levels
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_competition_categories_updated
BEFORE UPDATE ON competition_categories
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_achievement_types_updated
BEFORE UPDATE ON achievement_types
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_document_types_updated
BEFORE UPDATE ON document_types
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_coach_sports_updated
BEFORE UPDATE ON coach_sports
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_athlete_sports_updated
BEFORE UPDATE ON athlete_sports
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();



/*==============================================================
  SEED DATA
==============================================================*/

INSERT INTO competition_levels (name, description)
VALUES
('University', 'Competitions within a university'),
('Inter-Faculty', 'Competitions between faculties'),
('Inter-University', 'Competitions between universities'),
('State', 'State-level competitions'),
('Regional', 'Regional competitions'),
('National', 'National competitions'),
('International', 'International competitions'),
('Commonwealth', 'Commonwealth Games'),
('Olympic', 'Olympic Games');



INSERT INTO competition_categories (name)
VALUES
('Tournament'),
('Championship'),
('League'),
('Qualifier'),
('Friendly'),
('Festival'),
('Trials');



INSERT INTO achievement_types (name)
VALUES
('Gold Medal'),
('Silver Medal'),
('Bronze Medal'),
('Champion'),
('Runner-up'),
('Most Valuable Player'),
('Best Athlete'),
('Participation'),
('Certificate of Excellence'),
('Team Captain'),
('Sportsmanship Award');



INSERT INTO document_types
(name, is_required, is_public)
VALUES
('Profile Photo', TRUE, TRUE),
('Student ID Card', TRUE, FALSE),
('Admission Letter', FALSE, FALSE),
('Medical Clearance', FALSE, FALSE),
('Certificate', FALSE, TRUE),
('Competition Result Slip', FALSE, FALSE),
('Recommendation Letter', FALSE, FALSE),
('Other', FALSE, FALSE);


/*==============================================================
  DIGITAL REPOSITORY FOR STUDENT ATHLETE PROFILES
  PART 2B.1 - COMPETITIONS & ACHIEVEMENTS
==============================================================*/


/*==============================================================
  COMPETITIONS
==============================================================*/

CREATE TABLE competitions (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    athlete_profile_id UUID NOT NULL,

    sport_id UUID NOT NULL,

    competition_level_id UUID NOT NULL,

    competition_category_id UUID NOT NULL,

    title VARCHAR(255) NOT NULL,

    organizer VARCHAR(255),

    venue VARCHAR(255),

    city VARCHAR(150),

    state VARCHAR(150),

    country VARCHAR(150),

    start_date DATE NOT NULL,

    end_date DATE,

    position VARCHAR(100),

    medal VARCHAR(100),

    points NUMERIC(8,2),

    description TEXT,

    reviewed_by UUID,

    reviewed_at TIMESTAMP,

    review_comments TEXT,

    status verification_status
        DEFAULT 'PENDING',

    metadata JSONB
        DEFAULT '{}'::jsonb,

    created_by UUID NOT NULL,

    updated_by UUID,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP,

    CONSTRAINT fk_competition_athlete
        FOREIGN KEY (athlete_profile_id)
        REFERENCES athlete_profiles(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_competition_sport
        FOREIGN KEY (sport_id)
        REFERENCES sports(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_competition_level
        FOREIGN KEY (competition_level_id)
        REFERENCES competition_levels(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_competition_category
        FOREIGN KEY (competition_category_id)
        REFERENCES competition_categories(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_competition_creator
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_competition_updater
        FOREIGN KEY (updated_by)
        REFERENCES users(id)
        ON DELETE SET NULL,

    CONSTRAINT fk_competition_reviewer
        FOREIGN KEY (reviewed_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);



COMMENT ON TABLE competitions IS
'Stores every sporting competition an athlete has participated in.';

COMMENT ON COLUMN competitions.metadata IS
'Additional structured data that may differ between competitions.';



/*==============================================================
  ACHIEVEMENTS
==============================================================*/

CREATE TABLE achievements (

    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),

    athlete_profile_id UUID NOT NULL,

    competition_id UUID,

    achievement_type_id UUID NOT NULL,

    title VARCHAR(255) NOT NULL,

    awarding_body VARCHAR(255),

    awarded_on DATE,

    description TEXT,

    score NUMERIC(8,2),

    ranking INTEGER,

    reviewed_by UUID,

    reviewed_at TIMESTAMP,

    review_comments TEXT,

    status verification_status
        DEFAULT 'PENDING',

    metadata JSONB
        DEFAULT '{}'::jsonb,

    created_by UUID NOT NULL,

    updated_by UUID,

    created_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP,

    CONSTRAINT fk_achievement_athlete
        FOREIGN KEY (athlete_profile_id)
        REFERENCES athlete_profiles(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_achievement_competition
        FOREIGN KEY (competition_id)
        REFERENCES competitions(id)
        ON DELETE SET NULL,

    CONSTRAINT fk_achievement_type
        FOREIGN KEY (achievement_type_id)
        REFERENCES achievement_types(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_achievement_creator
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_achievement_updater
        FOREIGN KEY (updated_by)
        REFERENCES users(id)
        ON DELETE SET NULL,

    CONSTRAINT fk_achievement_reviewer
        FOREIGN KEY (reviewed_by)
        REFERENCES users(id)
        ON DELETE SET NULL
);



COMMENT ON TABLE achievements IS
'Stores awards, medals, recognitions and accomplishments earned by athletes.';

COMMENT ON COLUMN achievements.metadata IS
'Flexible JSON field for additional achievement-specific information.';



/*==============================================================
  INDEXES
==============================================================*/

-- Competitions

CREATE INDEX idx_competitions_athlete
ON competitions(athlete_profile_id);

CREATE INDEX idx_competitions_sport
ON competitions(sport_id);

CREATE INDEX idx_competitions_level
ON competitions(competition_level_id);

CREATE INDEX idx_competitions_category
ON competitions(competition_category_id);

CREATE INDEX idx_competitions_status
ON competitions(status);

CREATE INDEX idx_competitions_dates
ON competitions(start_date, end_date);

CREATE INDEX idx_competitions_created_by
ON competitions(created_by);

CREATE INDEX idx_competitions_reviewed_by
ON competitions(reviewed_by);

CREATE INDEX idx_competitions_deleted
ON competitions(deleted_at);

CREATE INDEX idx_competitions_metadata
ON competitions
USING GIN(metadata);



-- Achievements

CREATE INDEX idx_achievements_athlete
ON achievements(athlete_profile_id);

CREATE INDEX idx_achievements_competition
ON achievements(competition_id);

CREATE INDEX idx_achievements_type
ON achievements(achievement_type_id);

CREATE INDEX idx_achievements_status
ON achievements(status);

CREATE INDEX idx_achievements_awarded_on
ON achievements(awarded_on);

CREATE INDEX idx_achievements_created_by
ON achievements(created_by);

CREATE INDEX idx_achievements_reviewed_by
ON achievements(reviewed_by);

CREATE INDEX idx_achievements_deleted
ON achievements(deleted_at);

CREATE INDEX idx_achievements_metadata
ON achievements
USING GIN(metadata);



/*==============================================================
  UPDATED_AT TRIGGERS
==============================================================*/

CREATE TRIGGER trg_competitions_updated
BEFORE UPDATE ON competitions
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER trg_achievements_updated
BEFORE UPDATE ON achievements
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();