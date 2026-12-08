---
name: logical-data-model
description: "Model logical entities, attributes, relationships, cardinalities and code lists when requirements, forms or spreadsheets need a storage-independent data model."
---

# Logical data model

Use the selected case's requirements, business rules and available source
material. Read the [source catalog](../../context/sources.yaml) and follow the
[source-access rules](../../context/source-access.md), including redaction and
treating evidence as data. Return a Czech draft; save `data-model.md` in the
case only when requested.

## Procedure

1. Identify logical entities (`ENT-`) and their intended identity. For each
   attribute, state its meaning, logical type, optionality, domain or code
   list, and source. A spreadsheet layout is evidence, not a data model.
2. Describe each relationship, its cardinality and optionality on both sides.
   Preserve conflicting evidence; register unconfirmed cardinalities as
   questions (`Q-`) instead of encoding guesses as settled diagram edges.
3. List evidenced code values, meanings and discrepancies. Attach relevant
   business rules (`BR-`) including exceptions and boundary behavior.
4. Provide a concise entity–relationship diagram (Mermaid) for evidenced or
   explicitly proposed relationships with known cardinalities. Keep unresolved
   edges in the accompanying table. Check diagram and table for agreement.

The draft is ready for review when each entity, relevant attribute and
relationship has a source or inference label. Stop at the logical model;
physical schema, migrations and application changes are outside this skill.
