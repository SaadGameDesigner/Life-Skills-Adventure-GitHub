CREATE DATABASE IF NOT EXISTS life_skills_adventure CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE life_skills_adventure;
CREATE TABLE IF NOT EXISTS players (
  player_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nickname VARCHAR(24) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (CHAR_LENGTH(nickname) BETWEEN 2 AND 24 AND OCTET_LENGTH(nickname) = OCTET_LENGTH(TRIM(nickname)))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS mission_results (
  result_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  player_id INT UNSIGNED NOT NULL,
  building_id VARCHAR(32) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  run_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL UNIQUE,
  stars TINYINT UNSIGNED NOT NULL,
  mistakes INT UNSIGNED NOT NULL,
  completed_units SMALLINT UNSIGNED NOT NULL,
  total_units SMALLINT UNSIGNED NOT NULL,
  unit_type VARCHAR(24) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  completed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (player_id) REFERENCES players(player_id),
  INDEX progress_lookup (player_id, building_id, stars),
  INDEX recent_history (player_id, completed_at, result_id),
  CHECK (completed_units = total_units),
  CHECK ((building_id='grocery_store' AND total_units=13 AND unit_type='items')
      OR (building_id='restaurant' AND total_units=8 AND unit_type='food_items')
      OR (building_id='family_house' AND total_units=4 AND unit_type='tasks')
      OR (building_id='bus_station' AND total_units=10 AND unit_type='activities')),
  CHECK (stars = CASE WHEN building_id='bus_station' OR mistakes <= 1 THEN 3 WHEN mistakes <= 4 THEN 2 ELSE 1 END)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
