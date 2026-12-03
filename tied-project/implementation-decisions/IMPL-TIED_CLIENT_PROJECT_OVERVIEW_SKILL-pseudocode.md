# [IMPL-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] [ARCH-TIED_CLIENT_PROJECT_OVERVIEW_SKILL_BOUNDARY] [REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] — Project overview skill bootstrap.

Grammar-Version: v2

## Project overview skill bootstrap

procedure REGISTER_PROJECT_OVERVIEW_IN_STANDALONE_MANIFEST:
  # [IMPL-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] [ARCH-TIED_CLIENT_PROJECT_OVERVIEW_SKILL_BOUNDARY] [REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] [REQ-TIED_CLIENT_BOOTSTRAP_SKILLS] How: manifest skillName project-overview storeDir tools/bundled-project-overview-skill.
  Contract:
    INPUT: { manifest.json }
    OUTPUT: { skill_name: project-overview }
    PRE: tools/bundled-project-overview-skill/SKILL.md and reference.md exist; client-project-overview-writing.md in DOCS_TO_COPY
    POST: tied-install places .cursor/skills/project-overview
    DATA: client skills dirs
    DATA_TRANSITION: absent row to registered project-overview skill
    EFFECTS: IO
  ASSERT manifest lists project-overview
  RETURN skill_name

procedure PROJECT_OVERVIEW_SKILL_PROCEDURE:
  # [IMPL-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] [REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] How: read-only repo discovery; compose docs/PROJECT_OVERVIEW.md from template; README Project overview link only; preservation report; no TIED or src mutation.
  Contract:
    INPUT: sponsor message with optional /project-overview prefix
    OUTPUT: docs/PROJECT_OVERVIEW.md and minimal README subsection
    PRE: disable-model-invocation skill; guide and template inherited on client
    POST: no REQ/ARCH/IMPL writes; no src edits; README beyond link subsection unchanged semantically
    DATA: target docs markdown
    DATA_TRANSITION: discovery inputs to PROJECT_OVERVIEW sections and six figures default
    EFFECTS: IO when writing docs/ and README link
  STRIP prefix
  RESOLVE read-only product and tied-project layout
  COMPOSE per reference frozen sections
  PATCH readme link subsection only
  RETURN preservation report summary