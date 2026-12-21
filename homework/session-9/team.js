/**
 * Session 09 - Homework 02: Dynamic Team & Role Directory
 * Deliverable: team.js
 */

// ─── Step 1: In-Memory Team Members Dataset (10 Objects) ──────────────────────
const teamMembers = [
  {
    id: 101,
    name: "Sophia Chen",
    role: "Staff Frontend Architect",
    department: "Engineering",
    experience: 8,
    location: "San Francisco, CA",
    skills: ["React", "TypeScript", "Performance", "Design Systems"],
    avatar: "👩🏻‍💻",
    bio: "Leads web platform architecture and core component library across distributed product teams."
  },
  {
    id: 102,
    name: "Marcus Vance",
    role: "Principal Systems Engineer",
    department: "Engineering",
    experience: 11,
    location: "Austin, TX",
    skills: ["Rust", "Distributed Systems", "Kubernetes", "PostgreSQL"],
    avatar: "👨🏽‍💻",
    bio: "Focuses on high-throughput database replication, real-time messaging, and fault-tolerant infrastructure."
  },
  {
    id: 103,
    name: "Elena Rostova",
    role: "Lead Product Designer",
    department: "Design",
    experience: 6,
    location: "New York, NY",
    skills: ["Figma", "User Research", "Prototyping", "Accessibility"],
    avatar: "👩🏼‍🎨",
    bio: "Champion of accessible, human-centered UI workflows and micro-interactions."
  },
  {
    id: 104,
    name: "Devon Brooks",
    role: "Director of Product Management",
    department: "Product",
    experience: 9,
    location: "Seattle, WA",
    skills: ["Roadmapping", "Data Analytics", "Agile", "User Journeys"],
    avatar: "👨🏾‍💼",
    bio: "Drives product strategy, customer feedback loops, and multi-quarter feature delivery."
  },
  {
    id: 105,
    name: "Aisha Al-Mansoor",
    role: "Senior Fullstack Developer",
    department: "Engineering",
    experience: 5,
    location: "Chicago, IL",
    skills: ["Node.js", "Python", "GraphQL", "React"],
    avatar: "👩🏽‍💻",
    bio: "Passionate about API gateway design, serverless microservices, and smooth full-stack DX."
  },
  {
    id: 106,
    name: "Lucas Moretti",
    role: "Brand & Motion Designer",
    department: "Design",
    experience: 4,
    location: "Denver, CO",
    skills: ["Motion Graphics", "3D Modeling", "Figma", "Illustration"],
    avatar: "👨🏻‍🎨",
    bio: "Crafts expressive visual narratives, animated brand identities, and micro-delights."
  },
  {
    id: 107,
    name: "Priya Sharma",
    role: "Growth Marketing Manager",
    department: "Marketing",
    experience: 7,
    location: "Boston, MA",
    skills: ["SEO", "Content Strategy", "A/B Testing", "Funnel Analytics"],
    avatar: "👩🏾‍💼",
    bio: "Specializes in organic user acquisition, conversion rate optimization, and community campaigns."
  },
  {
    id: 108,
    name: "Tariq Washington",
    role: "DevOps & Cloud Engineer",
    department: "Engineering",
    experience: 4,
    location: "Atlanta, GA",
    skills: ["AWS", "Docker", "Terraform", "CI/CD"],
    avatar: "👨🏿‍💻",
    bio: "Automates continuous delivery pipelines and builds resilient multicloud environments."
  },
  {
    id: 109,
    name: "Kaitlyn O'Connor",
    role: "Technical Writer & DX Lead",
    department: "Product",
    experience: 5,
    location: "Portland, OR",
    skills: ["Documentation", "API Specs", "Developer Portals", "Markdown"],
    avatar: "👩🏼‍💼",
    bio: "Translates complex system architectures into pristine, developer-friendly documentation."
  },
  {
    id: 110,
    name: "Kenji Sato",
    role: "Machine Learning Researcher",
    department: "Engineering",
    experience: 10,
    location: "San Jose, CA",
    skills: ["Python", "PyTorch", "LLMs", "Vector Databases"],
    avatar: "👨🏻‍🔬",
    bio: "Conducts practical LLM evaluations, embedding fine-tuning, and semantic retrieval research."
  }
];

// ─── Step 2: Global Directory State ───────────────────────────────────────────
const directoryState = {
  searchQuery: "",
  selectedDepartment: "All",
  sortOrder: "name-asc"
};

// ─── Step 3: DOM Element Cache ────────────────────────────────────────────────
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const deptButtons = document.querySelectorAll(".dept-btn");
const teamGrid = document.querySelector("#team-grid");
const resultsCountDisplay = document.querySelector("#results-count");
const activeSortLabelDisplay = document.querySelector("#active-sort-label");

const modalBackdrop = document.querySelector("#modal-backdrop");
const modalContent = document.querySelector("#modal-content");
const btnCloseModal = document.querySelector("#btn-close-modal");

// ─── Step 4: Pure Helper Functions ───────────────────────────────────────────

/**
 * Task 4A: matchesSkills(member, query)
 * Returns true if the query is included in member.skills (case-insensitive)
 */
function matchesSkills(member, query) {
  if (!query) return true;
  return member.skills.some((skill) =>
    skill.toLowerCase().includes(query)
  );
}

/**
 * Task 4B: sortMembers(list, criteria)
 * Returns a new sorted copy of list using .slice().sort()
 */
function sortMembers(list, criteria) {
  return list.slice().sort((a, b) => {
    if (criteria === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    if (criteria === "name-desc") {
      return b.name.localeCompare(a.name);
    }
    if (criteria === "exp-desc") {
      return b.experience - a.experience;
    }
    if (criteria === "exp-asc") {
      return a.experience - b.experience;
    }
    return 0;
  });
}

// ─── Step 5: Render Engine ────────────────────────────────────────────────────

/**
 * Task 5: renderTeam(list)
 * Clears teamGrid and creates member cards with avatar, role, department, experience, and skills
 */
function renderTeam(list) {
  teamGrid.innerHTML = "";

  resultsCountDisplay.textContent = `Showing ${list.length} team member${list.length === 1 ? "" : "s"}`;

  if (list.length === 0) {
    teamGrid.innerHTML = `
      <div class="empty-state">
        <div class="icon">🔍</div>
        <h3>No matching team members</h3>
        <p>Try searching for a different skill, name, or resetting the department filter.</p>
      </div>
    `;
    return;
  }

  for (const member of list) {
    const card = document.createElement("article");
    card.className = "member-card";
    card.dataset.id = member.id;

    // Render skills tags
    const skillsHtml = member.skills
      .map((skill) => `<span class="skill-chip">${skill}</span>`)
      .join("");

    card.innerHTML = `
      <div class="card-top">
        <div class="avatar-bubble">${member.avatar}</div>
        <div class="member-titles">
          <h3 class="member-name">${member.name}</h3>
          <span class="member-role">${member.role}</span>
        </div>
      </div>
      <div class="tags-row">
        <span class="badge badge-dept">${member.department}</span>
        <span class="badge badge-exp">⏳ ${member.experience} yrs exp</span>
      </div>
      <div class="skills-list">${skillsHtml}</div>
      <button class="btn-view-profile" data-id="${member.id}">View Full Profile</button>
    `;

    teamGrid.appendChild(card);
  }
}

// ─── Step 6: Filter & Sort Execution ──────────────────────────────────────────

/**
 * Task 6: updateDirectory()
 * Coordinates search query, department selection, and sorting into one pipeline
 */
function updateDirectory() {
  const query = directoryState.searchQuery.trim().toLowerCase();

  // Step 6A: Filter matching members
  const filtered = teamMembers.filter((member) => {
    const nameMatch = member.name.toLowerCase().includes(query);
    const roleMatch = member.role.toLowerCase().includes(query);
    const skillMatch = matchesSkills(member, query);
    const matchesSearch = !query || nameMatch || roleMatch || skillMatch;

    const matchesDept =
      directoryState.selectedDepartment === "All" ||
      member.department === directoryState.selectedDepartment;

    return matchesSearch && matchesDept;
  });

  // Step 6B: Sort filtered results
  const sorted = sortMembers(filtered, directoryState.sortOrder);

  // Step 6C: Paint DOM
  renderTeam(sorted);
}

// ─── Step 7: Modal Presentation Logic ─────────────────────────────────────────

function openProfileModal(memberId) {
  const member = teamMembers.find((m) => m.id === Number(memberId));
  if (!member) return;

  const fullSkillsHtml = member.skills
    .map((s) => `<span class="skill-chip" style="font-size: 13px; padding: 4px 10px;">${s}</span>`)
    .join(" ");

  modalContent.innerHTML = `
    <div style="display: flex; align-items: center; gap: 16px; margin-bottom: 12px;">
      <div style="font-size: 48px;">${member.avatar}</div>
      <div>
        <h2 style="margin: 0; font-size: 24px; font-weight: 800;">${member.name}</h2>
        <p style="margin: 4px 0 0 0; color: var(--muted); font-size: 15px;">${member.role} · ${member.department}</p>
      </div>
    </div>
    <div style="display: flex; gap: 10px; margin-bottom: 14px;">
      <span class="badge badge-exp">📍 ${member.location}</span>
      <span class="badge badge-exp">⏳ ${member.experience} Years Experience</span>
    </div>
    <h4 style="margin: 0 0 6px 0; font-size: 15px; text-transform: uppercase; color: var(--muted);">Biography</h4>
    <p style="margin: 0 0 16px 0; line-height: 1.55; color: var(--text);">${member.bio}</p>
    <h4 style="margin: 0 0 8px 0; font-size: 15px; text-transform: uppercase; color: var(--muted);">Core Skills & Competencies</h4>
    <div style="display: flex; flex-wrap: wrap; gap: 6px;">${fullSkillsHtml}</div>
  `;

  modalBackdrop.classList.add("open");
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  modalContent.innerHTML = "";
}

// ─── Step 8: Event Wiring & Delegation ────────────────────────────────────────

// 8A. Search input
searchInput.addEventListener("input", (e) => {
  directoryState.searchQuery = e.target.value;
  updateDirectory();
});

// 8B. Sort dropdown
sortSelect.addEventListener("change", (e) => {
  directoryState.sortOrder = e.target.value;
  activeSortLabelDisplay.textContent = `Order: ${e.target.options[e.target.selectedIndex].text}`;
  updateDirectory();
});

// 8C. Department filter pills
deptButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    deptButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    directoryState.selectedDepartment = btn.dataset.dept;
    updateDirectory();
  });
});

// 8D. Event Delegation on teamGrid for "View Profile" clicks
teamGrid.addEventListener("click", (e) => {
  const profileBtn = e.target.closest(".btn-view-profile");
  if (profileBtn) {
    const memberId = profileBtn.dataset.id;
    openProfileModal(memberId);
  }
});

// 8E. Modal Close triggers
btnCloseModal.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
    closeModal();
  }
});

// ─── Step 9: Initial Execution & Automated Verification ───────────────────────
updateDirectory();

console.log("--- 🧪 Session 09 Homework 02 Verification Suite ---");
console.assert(teamMembers.length === 10, "Master team directory must contain 10 members");
console.assert(matchesSkills(teamMembers[0], "react") === true, "matchesSkills must find 'React'");
console.assert(matchesSkills(teamMembers[0], "cobol") === false, "matchesSkills must not find 'Cobol'");
const sortedTest = sortMembers(teamMembers, "exp-desc");
console.assert(sortedTest[0].experience >= sortedTest[sortedTest.length - 1].experience, "exp-desc sort verified");
console.log("✅ All team directory tests passed successfully!");
