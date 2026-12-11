-- Polymorphic link constraints
-- UserAccount: exactly one of studentId/employeeId must be filled
ALTER TABLE "user_account" ADD CONSTRAINT "user_account_exactly_one_owner" 
  CHECK (("student_id" IS NOT NULL AND "employee_id" IS NULL) OR 
         ("student_id" IS NULL AND "employee_id" IS NOT NULL));

-- LeaderAssignment: exactly one of studentId/employeeId must be filled
ALTER TABLE "leader_assignment" ADD CONSTRAINT "leader_assignment_exactly_one_subject" 
  CHECK (("student_id" IS NOT NULL AND "employee_id" IS NULL) OR 
         ("student_id" IS NULL AND "employee_id" IS NOT NULL));

-- Partial unique indexes
-- Not more than one active assignment per club
CREATE UNIQUE INDEX "leader_assignment_active_club_unique" 
  ON "leader_assignment" ("club_id") 
  WHERE "revoked_at" IS NULL;

-- One person - not more than one account
CREATE UNIQUE INDEX "user_account_student_unique" 
  ON "user_account" ("student_id") 
  WHERE "student_id" IS NOT NULL;

CREATE UNIQUE INDEX "user_account_employee_unique" 
  ON "user_account" ("employee_id") 
  WHERE "employee_id" IS NOT NULL;
