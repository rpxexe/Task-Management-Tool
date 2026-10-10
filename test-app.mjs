import assert from "node:assert";

const BASE_URL = "http://localhost:3000";

async function runTests() {
  console.log("🚀 Starting Full-Stack Integration Test Suite...\n");

  // 1. Test Landing Page
  console.log("1. Testing Public Landing Page (GET /)...");
  const landingRes = await fetch(`${BASE_URL}/`);
  assert.strictEqual(landingRes.status, 200, "Landing page should return 200");
  const landingHtml = await landingRes.text();
  assert.ok(landingHtml.includes("TaskPulse"), "Landing page should include brand name TaskPulse");
  console.log("   ✅ Landing page rendered successfully.\n");

  // 2. Test User Registration via Better Auth
  const testEmail = `dev_${Date.now()}@testskills.com`;
  const testPassword = "Password123!Secure";
  const testName = "Senior Developer Candidate";

  console.log(`2. Testing User Registration (POST /api/auth/sign-up/email) with ${testEmail}...`);
  const signUpRes = await fetch(`${BASE_URL}/api/auth/sign-up/email`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Origin": BASE_URL,
    },
    body: JSON.stringify({
      email: testEmail,
      password: testPassword,
      name: testName,
    }),
  });

  assert.strictEqual(signUpRes.status, 200, `Sign up should return 200. Got: ${signUpRes.status}`);
  const signUpData = await signUpRes.json();
  assert.ok(signUpData.user?.id, "Sign up response should contain user ID");
  console.log(`   ✅ User registered with ID: ${signUpData.user.id}`);

  // Extract session cookies
  const rawCookies = signUpRes.headers.get("set-cookie");
  assert.ok(rawCookies, "Response should set session cookie");
  const cookieHeader = rawCookies.split(",").map(c => c.split(";")[0].trim()).join("; ");
  console.log("   ✅ Received secure Better Auth session cookie.\n");

  // 3. Test Session Verification
  console.log("3. Testing Session Verification (GET /api/auth/get-session)...");
  const sessionRes = await fetch(`${BASE_URL}/api/auth/get-session`, {
    headers: { Cookie: cookieHeader },
  });
  assert.strictEqual(sessionRes.status, 200, "Session endpoint should return 200");
  const sessionData = await sessionRes.json();
  assert.strictEqual(sessionData?.user?.email, testEmail, "Session user email must match");
  console.log(`   ✅ Verified session for user: ${sessionData.user.email}\n`);

  // 4. Test Task Creation (POST /api/tasks)
  console.log("4. Testing Task Creation (POST /api/tasks)...");
  const task1Payload = {
    title: "Implement Core Neon PostgreSQL Schema",
    description: "Build robust relations and indexes for user task management.",
    status: "TODO",
    priority: "HIGH",
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    tags: "database, neon, prisma",
  };

  const createTaskRes1 = await fetch(`${BASE_URL}/api/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify(task1Payload),
  });

  assert.strictEqual(createTaskRes1.status, 201, "Creating task should return 201");
  const task1 = (await createTaskRes1.json()).task;
  assert.ok(task1.id, "Created task should have an ID");
  assert.strictEqual(task1.title, task1Payload.title);
  assert.strictEqual(task1.priority, "HIGH");
  console.log(`   ✅ Task 1 created with ID: ${task1.id}`);

  // Create Task 2
  const task2Payload = {
    title: "Design Responsive Dashboard Layout",
    description: "Desktop sidebar and mobile drawer navigation with theme toggle.",
    status: "IN_PROGRESS",
    priority: "URGENT",
    dueDate: new Date(Date.now() + 172800000).toISOString(),
    tags: "ui, tailwind, responsive",
  };

  const createTaskRes2 = await fetch(`${BASE_URL}/api/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify(task2Payload),
  });
  assert.strictEqual(createTaskRes2.status, 201);
  const task2 = (await createTaskRes2.json()).task;
  console.log(`   ✅ Task 2 created with ID: ${task2.id}\n`);

  // 5. Test Task Listing & Filters (GET /api/tasks)
  console.log("5. Testing Task Retrieval & Filters (GET /api/tasks)...");
  const listAllRes = await fetch(`${BASE_URL}/api/tasks`, {
    headers: { Cookie: cookieHeader },
  });
  assert.strictEqual(listAllRes.status, 200);
  const { tasks: allTasks } = await listAllRes.json();
  assert.strictEqual(allTasks.length, 2, "User should have 2 tasks");
  console.log(`   ✅ Retrieved all tasks (${allTasks.length} found)`);

  // Filter by Status: IN_PROGRESS
  const filterStatusRes = await fetch(`${BASE_URL}/api/tasks?status=IN_PROGRESS`, {
    headers: { Cookie: cookieHeader },
  });
  const { tasks: inProgTasks } = await filterStatusRes.json();
  assert.strictEqual(inProgTasks.length, 1, "Should filter 1 IN_PROGRESS task");
  assert.strictEqual(inProgTasks[0].id, task2.id);
  console.log("   ✅ Status filter (IN_PROGRESS) verified");

  // Filter by Priority: HIGH
  const filterPriorityRes = await fetch(`${BASE_URL}/api/tasks?priority=HIGH`, {
    headers: { Cookie: cookieHeader },
  });
  const { tasks: highTasks } = await filterPriorityRes.json();
  assert.strictEqual(highTasks.length, 1, "Should filter 1 HIGH priority task");
  assert.strictEqual(highTasks[0].id, task1.id);
  console.log("   ✅ Priority filter (HIGH) verified");

  // Search by text: "Neon"
  const searchRes = await fetch(`${BASE_URL}/api/tasks?search=Neon`, {
    headers: { Cookie: cookieHeader },
  });
  const { tasks: searchTasks } = await searchRes.json();
  assert.strictEqual(searchTasks.length, 1, "Search should match 1 task");
  assert.strictEqual(searchTasks[0].id, task1.id);
  console.log("   ✅ Search query verified\n");

  // 6. Test Task Updating (PATCH /api/tasks/[id])
  console.log(`6. Testing Task Completion & Update (PATCH /api/tasks/${task1.id})...`);
  const updateRes = await fetch(`${BASE_URL}/api/tasks/${task1.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify({
      status: "COMPLETED",
      description: "Updated description: Successfully migrated to Neon Cloud.",
    }),
  });

  assert.strictEqual(updateRes.status, 200);
  const updatedTask = (await updateRes.json()).task;
  assert.strictEqual(updatedTask.status, "COMPLETED");
  assert.ok(updatedTask.completedAt, "completedAt date should be populated when status is COMPLETED");
  console.log(`   ✅ Task marked COMPLETED at ${updatedTask.completedAt}\n`);

  // 7. Test Task Statistics (GET /api/tasks/stats)
  console.log("7. Testing Task Statistics (GET /api/tasks/stats)...");
  const statsRes = await fetch(`${BASE_URL}/api/tasks/stats`, {
    headers: { Cookie: cookieHeader },
  });
  assert.strictEqual(statsRes.status, 200);
  const { stats } = await statsRes.json();
  assert.strictEqual(stats.total, 2, "Total tasks must be 2");
  assert.strictEqual(stats.completed, 1, "Completed tasks must be 1");
  assert.strictEqual(stats.inProgress, 1, "In progress tasks must be 1");
  assert.strictEqual(stats.completionRate, 50, "Completion rate should be 50%");
  console.log(`   ✅ Statistics verified: Total: ${stats.total}, Completed: ${stats.completed}, Rate: ${stats.completionRate}%\n`);

  // 8. Test Profile API (GET & PATCH /api/profile)
  console.log("8. Testing Profile API (GET & PATCH /api/profile)...");
  const profileRes = await fetch(`${BASE_URL}/api/profile`, {
    headers: { Cookie: cookieHeader },
  });
  assert.strictEqual(profileRes.status, 200);
  const profileData = (await profileRes.json()).user;
  assert.strictEqual(profileData.email, testEmail);
  console.log(`   ✅ Profile fetched: ${profileData.name} (${profileData.email})`);

  const updateProfileRes = await fetch(`${BASE_URL}/api/profile`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookieHeader,
    },
    body: JSON.stringify({ name: "Lead Full-Stack Engineer" }),
  });
  assert.strictEqual(updateProfileRes.status, 200);
  const updatedProfile = (await updateProfileRes.json()).user;
  assert.strictEqual(updatedProfile.name, "Lead Full-Stack Engineer");
  console.log(`   ✅ Profile name updated to: ${updatedProfile.name}\n`);

  // 9. Test Task Deletion (DELETE /api/tasks/[id])
  console.log(`9. Testing Task Deletion (DELETE /api/tasks/${task2.id})...`);
  const deleteRes = await fetch(`${BASE_URL}/api/tasks/${task2.id}`, {
    method: "DELETE",
    headers: { Cookie: cookieHeader },
  });
  assert.strictEqual(deleteRes.status, 200);
  console.log("   ✅ Task deleted successfully via REST API.");

  // Verify only 1 task remains
  const verifyListRes = await fetch(`${BASE_URL}/api/tasks`, {
    headers: { Cookie: cookieHeader },
  });
  const { tasks: remainingTasks } = await verifyListRes.json();
  assert.strictEqual(remainingTasks.length, 1);
  console.log(`   ✅ Verified remaining tasks count: ${remainingTasks.length}\n`);

  console.log("🎉 ALL TESTS PASSED! Application is 100% functional with Neon PostgreSQL & Better Auth!\n");
}

runTests().catch(err => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
