# Database Schema Specification
## MoveEasy India - Relocation Operating System Database Design

This document details the PostgreSQL database schema design for the **MoveEasy India** MVP. It handles users, relocation profiles, properties/listings, neighborhoods, matchmaking, chat messaging, and premium subscriptions.

---

## 1. Entity Relationship Overview (Conceptual)

```mermaid
erDiagram
    USERS ||--|| FLATMATE_PROFILES : has
    USERS ||--o{ PROPERTIES_VERIFIED : owner_or_agent
    USERS ||--o{ CONNECTIONS : initiator_or_recipient
    USERS ||--o{ CHAT_MESSAGES : sends
    USERS ||--o{ SUBSCRIPTIONS : purchases
    NEIGHBORHOODS ||--o{ PROPERTIES : contains
    PROPERTIES ||--o{ PROPERTY_REVIEWS : has
```

---

## 2. Table Definitions (PostgreSQL DDL)

### 2.1 Core User Management
Stores authenticated user records linked from the Auth provider (Clerk/Firebase).

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_provider_id VARCHAR(255) UNIQUE NOT NULL, -- Clerk/Firebase user ID
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) UNIQUE,
    gender VARCHAR(10) CHECK (gender IN ('male', 'female', 'non-binary', 'other')),
    avatar_url VARCHAR(500),
    is_premium BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

### 2.2 Flatmate Relocation Profiles
Stores relocation details and flatmate preference configurations.

```sql
CREATE TABLE flatmate_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    company_name VARCHAR(150),       -- Current or joining company (e.g., Infosys, Wipro)
    college_name VARCHAR(150),       -- College/Alumni (e.g., NIT Patna)
    joining_date DATE,
    office_location_lat DECIMAL(9,6),
    office_location_lng DECIMAL(9,6),
    office_address TEXT,
    budget_min INT NOT NULL,
    budget_max INT NOT NULL,
    languages_spoken VARCHAR(50)[] DEFAULT '{}', -- E.g., ['Hindi', 'English', 'Bihari']
    food_preference VARCHAR(20) CHECK (food_preference IN ('veg', 'non-veg', 'vegan', 'any')),
    habits_smoking VARCHAR(20) CHECK (habits_smoking IN ('yes', 'no', 'outside')),
    habits_drinking VARCHAR(20) CHECK (habits_drinking IN ('yes', 'no', 'socially')),
    preferred_gender VARCHAR(15) CHECK (preferred_gender IN ('same', 'any')),
    bio TEXT,
    is_searching BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_flatmate_profiles_company ON flatmate_profiles(company_name);
CREATE INDEX idx_flatmate_profiles_college ON flatmate_profiles(college_name);
```

### 2.3 Neighborhoods (Relocation Score Metadata)
Houses geospatial information and score assessments for city sectors.

```sql
CREATE TABLE neighborhoods (
    id SERIAL PRIMARY KEY,
    city VARCHAR(50) NOT NULL DEFAULT 'Bangalore',
    name VARCHAR(100) UNIQUE NOT NULL, -- E.g., 'HSR Layout'
    safety_score DECIMAL(3,1) CHECK (safety_score BETWEEN 0 AND 10),
    metro_access_score DECIMAL(3,1) CHECK (metro_access_score BETWEEN 0 AND 10),
    cost_score DECIMAL(3,1) CHECK (cost_score BETWEEN 0 AND 10),
    food_score DECIMAL(3,1) CHECK (food_score BETWEEN 0 AND 10),
    overall_score DECIMAL(3,1) GENERATED ALWAYS AS (
        (safety_score + metro_access_score + cost_score + food_score) / 4.0
    ) STORED,
    description TEXT,
    centroid_lat DECIMAL(9,6),
    centroid_lng DECIMAL(9,6),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_neighborhoods_city_name ON neighborhoods(city, name);
```

### 2.4 Properties & Accommodations
Stores PG, hostel, and apartment details.

```sql
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    neighborhood_id INT REFERENCES neighborhoods(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(20) CHECK (type IN ('pg', 'hostel', 'shared_flat', 'entire_flat')),
    rent_monthly DECIMAL(10,2) NOT NULL,
    deposit DECIMAL(10,2) NOT NULL,
    lat DECIMAL(9,6) NOT NULL,
    lng DECIMAL(9,6) NOT NULL,
    address TEXT NOT NULL,
    amenities VARCHAR(100)[] DEFAULT '{}', -- E.g., ['Wi-Fi', 'AC', 'Power Backup', 'Gym']
    sharing_type VARCHAR(20) CHECK (sharing_type IN ('single', 'double', 'triple', '4+')),
    gender_allowed VARCHAR(10) CHECK (gender_allowed IN ('boys', 'girls', 'co-ed')),
    images VARCHAR(500)[] DEFAULT '{}',
    is_verified BOOLEAN DEFAULT FALSE,
    verification_date DATE,
    owner_contact_phone VARCHAR(20) NOT NULL,
    owner_name VARCHAR(100) NOT NULL,
    available_from DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_properties_rent ON properties(rent_monthly);
CREATE INDEX idx_properties_type ON properties(type);
```

### 2.5 Roommate Connections & Matches
Tracks connection requests and matches between users seeking roomies.

```sql
CREATE TABLE connections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(20) CHECK (status IN ('pending', 'accepted', 'declined')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_connection_pair UNIQUE(sender_id, receiver_id),
    CONSTRAINT self_connect_check CHECK (sender_id != receiver_id)
);

CREATE INDEX idx_connections_sender ON connections(sender_id);
CREATE INDEX idx_connections_receiver ON connections(receiver_id);
```

### 2.6 Chat Messages
Enables direct communication between users once they accept a connection request.

```sql
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    connection_id UUID REFERENCES connections(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_chat_messages_conn ON chat_messages(connection_id);
CREATE INDEX idx_chat_messages_created ON chat_messages(created_at DESC);
```

### 2.7 Premium Transactions
Stores transactional receipts and premium match status logs.

```sql
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    stripe_payment_intent VARCHAR(255) UNIQUE,
    amount DECIMAL(6,2) NOT NULL DEFAULT 299.00,
    status VARCHAR(20) CHECK (status IN ('active', 'expired', 'refunded')) DEFAULT 'active',
    start_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subscriptions_user ON subscriptions(user_id);
```

---

## 3. Database Indexes and Performance Optimizations
1. **Spatial Queries:** For production scale, PostgreSQL's `PostGIS` should be activated, allowing GIST indexes on coordinates:
   ```sql
   -- CREATE EXTENSION postgis;
   -- ALTER TABLE properties ADD COLUMN geom GEOMETRY(Point, 4326);
   -- CREATE INDEX idx_properties_geom ON properties USING GIST (geom);
   ```
2. **Text Search:** Generalized Inverted Index (GIN) on `company_name` and `college_name` for autocomplete searching:
   ```sql
   CREATE INDEX idx_flatmate_profiles_company_trgm ON flatmate_profiles USING gin (company_name gin_trgm_ops);
   CREATE INDEX idx_flatmate_profiles_college_trgm ON flatmate_profiles USING gin (college_name gin_trgm_ops);
   ```
