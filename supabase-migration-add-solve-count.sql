-- 풀이 횟수 필드 추가 마이그레이션
-- Supabase SQL Editor에서 실행하세요

-- solve_count 컬럼 추가 (기본값 1)
ALTER TABLE problems ADD COLUMN IF NOT EXISTS solve_count integer DEFAULT 1 NOT NULL;

-- 기존 데이터는 1로 설정
UPDATE problems SET solve_count = 1 WHERE solve_count IS NULL;
