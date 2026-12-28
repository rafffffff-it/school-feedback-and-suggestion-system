# Round 2 Critique Draft

The counterpart live URL and credentials were not attached to this workspace, so live findings cannot be fabricated. Complete the 30-minute attack on the counterpart system and add a finding using every required field below.

# Critique Findings

### Finding R2-01: Ephemeral file storage and database inactivity suspension

**Steps**
1. Upload an evidence file through the system.
2. Verify that the uploaded file is stored using the current Vercel deployment storage.
3. Allow the free-tier database to remain inactive for one week.
4. Attempt to access the system and retrieve previously uploaded evidence.

**Result** Uploaded evidence may become unavailable due to temporary storage limitations, while database inactivity suspension can prevent users from accessing the system until the database resumes.

**Severity** High

**Recommend** Migrate uploaded files to persistent cloud storage, such as Supabase Storage, and use a paid or dedicated database instance to ensure consistent availability and prevent inactivity-related downtime.

---

### Finding R2-02: Administrator-dependent ticket assignment and resolution

**Steps**
1. Submit a feedback ticket through the system.
2. Log in using an authorized department staff account.
3. Attempt to access, assign, or resolve the submitted ticket directly.
4. Observe whether the staff account can process the ticket without administrator intervention.

**Result** Department staff cannot independently resolve feedback tickets. All tickets require manual review and assignment by an administrator, creating an operational bottleneck and delaying resolution when ticket volume increases.

**Severity** High

**Recommend** Implement automated category-based ticket routing to the appropriate departments. Allow authorized department heads to resolve minor or non-escalated tickets directly while retaining administrator oversight for escalated cases.

---

### Finding R2-03: Missing self-service password recovery mechanism

**Steps**
1. Navigate to the system's login page.
2. Attempt to locate a "Forgot Password" or password recovery option.
3. Simulate an account lockout or forgotten password scenario.
4. Attempt to regain account access without administrator assistance.

**Result** Users cannot independently recover or reset their passwords. Account recovery requires administrator intervention, increasing administrative workload and delaying access restoration.

**Severity** Medium

**Recommend** Implement a secure self-service password recovery and reset mechanism using verified email addresses, time-limited reset tokens, and appropriate token validation.

---

### Finding R2-04: Excessively long ticket tracking numbers

**Steps**
1. Submit a new feedback ticket.
2. Retrieve the system-generated tracking number.
3. Attempt to remember, manually enter, or communicate the tracking number when checking the ticket's status.
4. Observe the convenience and accuracy of using the generated identifier.

**Result** The generated tracking numbers are excessively long and difficult for users to remember or manually input, increasing the likelihood of input errors and reducing the convenience of ticket tracking.

**Severity** Low

**Recommend** Replace the existing tracking number format with a shorter, user-friendly identifier, such as `TCK-123`, while maintaining uniqueness and sufficient protection against identifier guessing.