use template_db;

-- Add status column to existing note table if it doesn't exist
ALTER TABLE note
ADD COLUMN IF NOT EXISTS status varchar(50) default 'not started' null;

-- Update existing notes to have default status
UPDATE note SET status = 'not started' WHERE status IS NULL;
