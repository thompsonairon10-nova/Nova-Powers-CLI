# Powers CLI engine routing

Use these commands at the interactive Powers prompt.

    engine list
    engine show planning
    engine run planning plan {"action":"get"}
    engine run scheduler background_jobs {}
    engine run grandmaster verify_syntax {"path":"nova-powers.mjs"}

The catalogue describes 41 capabilities. Six also have direct workflows. Listing a route does not establish availability of a browser, device, account or model. Pass the specific allowed tool as routeTool in structured requests. Supply its parameters as an args object. A broad engine selection does not approve a nested operation. Use the normal tool approval flow for protected actions.

Named browsers use the browser controller. Open the requested browser before sending session operations. Existing direct open_browser calls retain their original behavior.

Run node --test tests/engine*.test.mjs tests/universal-engine-routing.test.mjs from the repository root. The live test creates a temporary home and uses no phone or provider credentials.

This cumulative patch targets Powers 95cd694. Check git apply --check first. To back it out on an otherwise unchanged tree, check git apply --reverse --check before applying the reverse patch.
