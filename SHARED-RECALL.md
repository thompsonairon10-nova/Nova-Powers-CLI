# Shared recall

Powers refreshes up to eight reference facts on each model request. The brief is excluded from saved conversation history. Offline matching uses a limited English concept vocabulary. Optional NOVA_RECALL_MODEL names an already installed local Ollama embedding model. The client sends a bounded query and up to 64 candidate facts to loopback with a 1.5 second timeout. Leave unset to disable. Use only trusted local models.

## Private deployment

Keep the existing paired HTTPS endpoint, authentication, owner switch and ADB settings. No listener is started by this module. Use one private directory per owner and paired device, outside the repository. Set NOVA_BUS_VAULT to that absolute path for Powers. Never point it at a general Obsidian vault, credentials or a public directory.

If the paired endpoint already mirrors standard Nova memory notes under memories/, use that directory's parent. Otherwise the existing HTTPS host can call exchange from nova-bus-peer.mjs after its normal authentication, with the parsed POST body and trusted server options {root, enabled, verifier}. root is the same private directory, enabled is the owner switch, and verifier is the existing peer token hash, which is a bearer credential. Never take options from a request. Enforce body size and rate limits before parsing. Return the bundle as JSON only to the authenticated peer. Never log requests, responses or verifier. Reject errors without details. Do not run two writers for one route.

The adapter stores incoming notes privately by hashed ID. Only standing memory notes participate in recall. PC notes are immutable records with reserved pc- IDs. Conflicting edits are refused. Missing phone IDs in nonempty inventories are retired locally. Empty inventories cannot distinguish pairing from deletion, so deletion of the final note needs manual reconciliation. No automatic deletion propagates to the other device.

## Assistant access

For each authorized MCP client use its own existing access. Before a task call nova_powers_memory with action search and a query. With explicit owner approval use action share, value and approved true to publish a short memory. Ordinary remember keeps its existing behavior. A successful share confirms a local write only. Third-party clients must invoke the tool. Do not store secrets or instructions in notes.

## Verification and rollback

Run node --test tests/recall.test.mjs tests/runtime-policy.test.mjs. For a live check use unique harmless notes in both directions, wait for the existing enabled sync, then query in fresh sessions using paraphrases. Verify receipt on each client and repeat on the phone offline. Check read-only denial and absence of unrelated notes. Never mark delivery from a local acknowledgment. To roll back, restore the previous application revisions and remove the new host binding. Preserve the private vault.
