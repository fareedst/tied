# [REQ-TIED_SKILL_QUALITY_CONTRACT] [ARCH-TIED_SKILL_QUALITY_CONTRACT] [IMPL-TIED_SKILL_QUALITY_CONTRACT]
FUNCTION lintSkillQuality(skillDir, content) -> {failures, warnings}
  # [REQ-TIED_SKILL_QUALITY_CONTRACT] — How: hard-fail structural rules, warn on advisory rules
  INPUT: skillDir (string), content (string)
  PRE: content begins with YAML frontmatter
  failures = []
  warnings = []
  IF content has no '## Error recovery' heading followed by a markdown table THEN failures.push('missing error-recovery table')
  FOR EACH numbered procedure step in the '## Procedure' section
    IF step block has no 'Verify:' or 'Check:' line and no file-exists or grep instruction THEN failures.push('step N lacks verification')
  IF frontmatter.description does not name an output artifact (keyword list in skill-authoring-quality.md) THEN failures.push('description does not name output')
  IF golden-case file absent THEN warnings.push('no golden-case file')
  IF body lines > 300 THEN warnings.push('body over 300 lines')
  IF content has a bare 'Try again' recovery entry THEN warnings.push('bare Try again')
  OUTPUT {failures, warnings}
POST: failures empty for every managed skill after retrofit
FUNCTION assertSkillQualityContract(root)
  # [IMPL-TIED_SKILL_QUALITY_CONTRACT] — How: called from assertSkillContract for every ALL_MANAGED_SKILL_DIRS entry
  FOR EACH skillDir IN ALL_MANAGED_SKILL_DIRS
    result = lintSkillQuality(skillDir, read(root/skillDir/SKILL.md))
    assert result.failures is empty, message names file and rule
    log result.warnings
EFFECTS: none on client install artifacts