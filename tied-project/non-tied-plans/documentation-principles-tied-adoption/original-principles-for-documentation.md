# **Principles for agent-authored project documentation**

Project documentation should be treated as an engineered communication system, not merely a record of information. It must support human comprehension, agent interpretation, navigation, decision-making, implementation, and continued evolution.

The objective is to produce documents that are **easy to scan, easy to understand, difficult to misinterpret, and inexpensive to maintain.**

## **1. Technical writing principles**

- Prefer precision, clarity, and brevity over conversational completeness.
- Use direct, declarative statements and active voice.
- Express one primary concept per paragraph.
- Use consistent terminology throughout the project.
- Define specialized terms before relying on them.
- Eliminate unnecessary repetition, qualifiers, and introductory language.
- Distinguish facts, assumptions, requirements, recommendations, and opinions.
- Make conditions, constraints, exceptions, and consequences explicit.
- Prefer concrete examples over abstract explanations when they improve understanding.
- Write for the reader's comprehension rather than reproducing the author's reasoning process.

## **2. Information architecture**

Organize information according to its purpose and relationships, rather than the sequence in which it was discovered.

- Establish a clear purpose and scope for each document.
- Give each document a primary responsibility.
- Progress from general concepts to specific details.
- Establish context before introducing complexity.
- Group related information into cohesive sections.
- Separate descriptive, instructional, reference, and decision-making content.
- Maintain a predictable heading hierarchy.
- Make sections independently understandable wherever practical.
- Establish explicit relationships between documents.
- Maintain a single authoritative source for each significant piece of information.

## **3. Progressive disclosure**

Allow readers to consume information at different levels of depth without requiring them to process the entire document.

01

**Orientation**

Purpose, scope, and relevance

02

**Overview**

Major concepts and relationships

03

**Understanding**

Features, behaviors, and rationale

04

**Specification**

Contracts, rules, and constraints

05

**Execution and verification**

Procedures, implementation, and evidence

A reader should be able to stop at any appropriate level and leave with a coherent understanding of the subject at that level.

## **4. Visual communication and Markdown formatting**

Use formatting as a semantic communication mechanism, not simply as decoration.

| Element          | Primary purpose                                 |
| ---------------- | ----------------------------------------------- |
| Headings         | Establish hierarchy and subject boundaries      |
| Paragraphs       | Explain concepts and relationships              |
| Bulleted lists   | Present unordered collections                   |
| Numbered lists   | Express sequences and priorities                |
| Tables           | Compare or classify structured information      |
| Bold text        | Emphasize significant concepts                  |
| Italics          | Provide secondary emphasis                      |
| Inline code      | Identify literal technical values               |
| Code fences      | Present code, configuration, and examples       |
| Blockquotes      | Isolate quotations or significant statements    |
| Checklists       | Represent completion and verification           |
| Horizontal rules | Establish major contextual transitions          |
| Links            | Connect related or authoritative information    |
| Diagrams         | Communicate relationships and behavior          |
| Images           | Communicate visual characteristics and examples |

Avoid excessive emphasis, deeply nested lists, unnecessarily large tables, and long uninterrupted passages of text.

Establish consistent formatting conventions across the entire documentation collection.

## **5. Diagrams and graphical communication**

Use visual representations when they communicate information more effectively than prose.

**Flowcharts**

Processes, decisions, control flow, and workflows.

**Sequence diagrams**

Interactions, responsibilities, ordering, and communication.

**State diagrams**

States, transitions, lifecycle, and permitted behavior.

**Architecture diagrams**

Components, boundaries, dependencies, and layers.

**Charts and plots**

Quantitative comparisons, measurements, trends, and distributions.

### **Graphical standards**

- Prefer Mermaid for maintainable, text-based technical diagrams.
- Prefer SVG for precise, scalable, custom illustrations.
- Use raster images for screenshots and photographic information.
- Give every significant visual a clear purpose and caption.
- Limit each diagram to a manageable number of concepts.
- Decompose complex diagrams into coordinated smaller diagrams.
- Use consistent visual semantics for shapes, colors, arrows, and boundaries.
- Provide legends where visual semantics are not obvious.
- Ensure readability across screen sizes and light/dark themes.
- Do not make an image the exclusive source of essential technical information.
- Maintain graphical source files alongside the documentation.

## **6. Cognitive load management**

Reduce the mental effort required to understand and retain information.

- Introduce concepts incrementally.
- Minimize the number of unrelated concepts presented together.
- Maintain contextual continuity between sections.
- Provide explicit transitions when changing subjects or perspectives.
- Keep related explanations and illustrations close together.
- Place comparisons side by side where possible.
- Use whitespace to establish meaningful visual separation.
- Use summaries to consolidate complex subjects.
- Avoid requiring readers to remember information from distant sections.

## **7. Semantic precision**

Make the meaning of information explicit, particularly where an agent must interpret or act on it.

| Information type  | Meaning                                |
| ----------------- | -------------------------------------- |
| Fact              | Established information                |
| Requirement       | Something that must be satisfied       |
| Constraint        | A limit on acceptable choices          |
| Invariant         | Something that must remain true        |
| Decision          | A selected course of action            |
| Rationale         | Why a decision was made                |
| Assumption        | Something accepted but not established |
| Recommendation    | A preferred but optional choice        |
| Observation       | Something recorded or measured         |
| Unknown           | Information not yet established        |
| Open question     | Something requiring investigation      |
| Deferred decision | A choice intentionally postponed       |

Do not intermingle these information types in a way that requires the reader to infer their authority or significance.

Use normative terms such as **MUST**, **SHOULD**, and **MAY** consistently where obligations are being expressed.

## **8. Agent-oriented document design**

Make documents efficient for agents to retrieve, interpret, reference, and modify.

- Use stable, descriptive document names.
- Use predictable section names for recurring information types.
- Assign stable identifiers to significant requirements, decisions, contracts, and behaviors.
- Make document sections independently retrievable.
- Avoid ambiguous pronouns and implicit references.
- Prefer explicit entity names over context-dependent language.
- Use structured lists, tables, and machine-readable blocks where appropriate.
- Establish explicit cross-document references.
- Identify authoritative versus derived information.
- Make dependencies and prerequisites discoverable.
- Express unresolved matters explicitly rather than allowing agents to invent resolutions.
- Minimize the amount of unrelated context an agent must load to perform a task.

A document should remain understandable when an agent retrieves only the relevant section.

## **9. Operational precision**

When documentation describes actions, make those actions sufficiently precise to support execution and verification.

- Identify prerequisites and required inputs.
- Specify the responsible actor or component.
- Express intended actions unambiguously.
- Define expected outputs and postconditions.
- Identify side effects and state changes.
- Describe failure conditions and recovery behavior where established.
- Distinguish idempotent from non-idempotent operations.
- Provide executable examples where appropriate.
- Establish observable success criteria.
- Separate proposed behavior from demonstrated behavior.

Where practical, operational documentation should approach the precision of a specification or build system rather than that of a conversational explanation.

## **10. Perspective and temporal clarity**

Prevent confusion between different views of the system and different points in its evolution.

Explicitly distinguish:

- Existing implementation
- Intended behavior
- Proposed changes
- Approved changes
- Future possibilities
- Historical behavior
- Deprecated behavior
- Verified results

Similarly, distinguish the perspectives of users, operators, developers, administrators, external systems, and agents.

Do not silently transition between perspectives or temporal states within an explanation.

## **11. Documentation integrity and traceability**

Treat documentation as part of the software system and subject it to comparable integrity controls.

- Maintain consistency between documentation, implementation, and tests.
- Preserve traceability between requirements, architecture, implementation, and verification.
- Make contradictions visible.
- Identify obsolete or superseded information.
- Avoid duplicating authoritative specifications.
- Prefer references to authoritative information over copied content.
- Record the rationale for consequential decisions.
- Distinguish verified claims from unverified assertions.
- Validate links, references, identifiers, examples, and diagrams.
- Make documentation changes reviewable and attributable.

## **12. Maintainability and evolution**

Design documentation for continued modification by both humans and agents.

- Prefer localized changes over changes distributed across many documents.
- Use reusable document structures.
- Separate stable concepts from frequently changing details.
- Avoid unnecessary coupling between documents.
- Preserve stable identifiers when reorganizing content.
- Generate derived documentation where practical.
- Remove obsolete content rather than continuously appending corrections.
- Preserve historical information separately when it remains valuable.
- Keep Markdown source readable independently of its rendered presentation.
- Avoid unnecessary dependencies on proprietary rendering features.

## **13. Accessibility and presentation**

Ensure information is accessible through different reading methods and rendering environments.

- Do not rely exclusively on color to communicate meaning.
- Provide meaningful alternative text for images.
- Maintain sufficient contrast.
- Use descriptive link text.
- Use semantic heading levels.
- Avoid unnecessarily wide tables and diagrams.
- Support both rendered Markdown and raw-text consumption.
- Ensure essential information survives when graphical content cannot be rendered.
- Consider small screens, printed documents, and assistive technologies.

## **14. Document quality assessment**

Instruct the agent to evaluate its output against several independent quality attributes before considering a document complete.

| Quality attribute    | Assessment question                                                           |
| -------------------- | ----------------------------------------------------------------------------- |
| Correctness          | Is the information accurate?                                                  |
| Completeness         | Is sufficient information provided for its purpose?                           |
| Clarity              | Can the intended reader understand it?                                        |
| Precision            | Can it be interpreted unambiguously?                                          |
| Discoverability      | Can relevant information be found quickly?                                    |
| Scannability         | Can the structure be understood without reading everything?                   |
| Cohesion             | Does each section have a coherent responsibility?                             |
| Consistency          | Does it agree with related documentation?                                     |
| Actionability        | Can the reader determine what to do?                                          |
| Verifiability        | Can significant claims and outcomes be checked?                               |
| Traceability         | Can information be connected to its origins and consequences?                 |
| Maintainability      | Can the document be changed economically?                                     |
| Interpretability     | Can an agent process it without excessive inference?                          |
| Visual effectiveness | Does the presentation improve comprehension?                                  |
| Information density  | Does the content justify the attention it requires?                           |
| Context efficiency   | Can an agent retrieve useful information without loading unnecessary content? |

## **15. Establish a project documentation standard**

Rather than instructing agents to apply all conventions uniformly to every document, establish document profiles appropriate to different purposes.

| Document profile         | Primary communication objective             |
| ------------------------ | ------------------------------------------- |
| Overview                 | Orientation and understanding               |
| Conceptual explanation   | Establishing mental models                  |
| Requirements             | Defining obligations and outcomes           |
| Architecture             | Communicating structure and relationships   |
| Behavioral specification | Defining system behavior                    |
| Contract                 | Establishing precise agreements             |
| Decision record          | Preserving choices and rationale            |
| Reference                | Providing efficient information lookup      |
| Tutorial                 | Developing understanding through experience |
| Procedure                | Guiding task completion                     |
| Runbook                  | Supporting repeatable execution             |
| Troubleshooting guide    | Diagnosis and recovery                      |
| Plan                     | Coordinating future work                    |
| Report                   | Communicating findings and evidence         |
| Verification record      | Establishing demonstrated correctness       |
| Glossary                 | Establishing shared semantic understanding  |

Each profile should eventually have its own structural conventions, required information, formatting preferences, and quality criteria.

## **Governing principles**

The overarching directives I would give the documentation agent are:

> **Write for comprehension, structure for retrieval, specify for interpretation, illustrate for understanding, and organize for change.**

Treat the following as complementary objectives:

- **Human-readable:** intuitive, visually organized, and easy to comprehend.
- **Agent-readable:** explicit, structured, retrievable, and semantically precise.
- **Machine-validatable:** mechanically checkable wherever practical.
- **Operationally useful:** capable of directing action and establishing success.
- **Evolution-friendly:** capable of adapting alongside the system without accumulating contradictions.

The measure of documentation quality is not how much information it contains, but how effectively it enables its consumers to understand, decide, act, and verify with the least unnecessary effort.