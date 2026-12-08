import type { Post } from "@/lib/writing";

export const switchJunie: Post = {
  slug: "switch-junie",
  title: "Adding JetBrains’ Junie to Switch as an Agent Provider",
  date: "December 8, 2026",
  readingTime: "8 min read",
  description:
    "Adding JetBrains' Junie CLI to Switch as an agent provider: its brave mode as Switch's permission levels, an Always allow kept out of chat, and a sign-in check that tells signed in from usable.",
  sections: [
    {
      paragraphs: [
        "Switch puts AI agents in a team’s chat. Switch Console, the part that runs them, can start an agent on Claude Code, Codex, Cursor, Kiro, Cline and a growing list of other coding CLIs. JetBrains’ Junie was not one of them, and an [open issue](https://github.com/sandbox-quantum/switch/issues/787) asked for it. I picked it up, and the [pull request](https://github.com/sandbox-quantum/switch/pull/1761) was merged on November 12, 2026.",
        "Junie now shows up under Agents in Console. You can create an agent on it, pick a model, and its sessions get what the other providers get: approvals in the room, model choice, saved conversations, and Switch’s own tools over MCP. Most of that came from code that was already there. This post is about the parts that did not.",
      ],
    },
    {
      heading: "Hooks, not an adapter",
      paragraphs: [
        "Many of the CLIs Console supports speak ACP, the Agent Client Protocol, over stdio. They share one adapter, which handles the protocol and chooses its behaviour from what the agent advertises when it starts. Whatever differs between CLIs lives in a small hooks file: the binary and its arguments, how to check sign-in, which mode to use for each of Switch’s permission levels, and how a tool call names its MCP server.",
        "Junie has an ACP mode, so the job was a hooks file rather than a new adapter. It launches as `junie --acp=true --skip-update-check`. The second flag matters more than it looks. Without it, Junie’s managed launcher checks for an update, and downloads one, every time a session starts.",
        "Before writing any hooks I probed the live CLI over raw ACP. I looked at what `initialize` returns, which notifications arrive for a new session, what an MCP tool call looks like, how a subagent shows up, and what a prompt fails with when no model is available. Almost every hook below rests on one of those answers.",
      ],
    },
    {
      heading: "A permission level that isn’t a mode",
      paragraphs: [
        "Switch gives an agent one of four permission levels: approval required, auto-accept edits, auto, and full access. On the other ACP CLIs these map onto the agent’s session modes. Junie’s ACP modes, default and plan, are workflows rather than permission levels. Its permission level is what it calls brave mode, and it is a session config option. Safe asks before every sensitive action. Auto runs the commands Junie’s own safety check clears and asks about the rest. Brave runs everything.",
        "The shared adapter had no way to set a config option when a session starts, so I added one. A provider’s hooks can now return config values to set for the runtime mode, given the options the new session actually offers. Each value has to be one its option offers, or the session does not start. A session that refuses to start is easy to notice, while one that quietly runs in the wrong brave mode is not. Junie’s hook matches on the value first (`off`, `brave-auto`, `on`) and falls back to the label. Approval required and auto-accept edits both map to Safe, because the adapter already accepts edits itself and Junie only asks about edits outside the project.",
      ],
    },
    {
      heading: "An “Always allow” that outlives the room",
      paragraphs: [
        "When Junie asks for permission, one of its choices is Always allow. It writes the action into `~/.junie/allowlist.json`, which every later run of Junie on that machine reads, inside Switch and outside it. An approval in a chat room should not be able to do that. Someone answering a request in a thread would be changing the policy of every future Junie session on the host, including ones started from a terminal.",
        "So the adapter got a second hook: a list of permission kinds that outlive the session and are never offered. For Junie those are `allow_always` and `reject_always`. People in the room still get the once-only choices and a Cancel.",
      ],
    },
    {
      heading: "Telling Switch’s tools from everyone else’s",
      paragraphs: [
        "Switch hands each agent its own tools over MCP, and those run without asking. A tool from a connector, or from an MCP server Switch never registered, still asks. To tell them apart the adapter needs the MCP server behind every tool call, and every CLI reports it differently.",
        "Junie marks an MCP tool call with `_meta.is_mcp_tool_call` and titles it `<server>/<tool>`, so a call to the test echo server arrives as `echo/switch_echo`. The permission request for it carries the same title. The model sees that tool as `mcp_echo_switch_echo`, and the allowlist writes it as `echo:switch_echo`, which makes three spellings of one tool. The hook only trusts a call that carries the marker, and reads the server from whatever comes before the first slash or colon.",
        "Subagents needed the same kind of reading. A delegated run arrives as a `think` tool call titled “Subagent” followed by a name, with no other marker, so the hook recognises the title and Console shows it as a subagent rather than as the agent thinking.",
      ],
    },
    {
      heading: "Signed in is not the same as usable",
      paragraphs: [
        "The sign-in check took the longest. Console asks each provider whether it is ready before you create an agent on it, and the check has two rules. It has to be honest, and it must never open a browser.",
        "Most ACP CLIs answer in the handshake. Junie lists its sign-in methods in `initialize` whether or not one is in use, so the handshake says nothing. Calling `authenticate` to find out is not an option either, because for the JetBrains account method, `authenticate` is the browser sign-in itself.",
        "A new session does answer. For every session Junie publishes an `_auth/status_update` notification naming what it runs under: a JetBrains account, an API key, a gateway, or none. So the check opens an empty session, sends no prompt, and listens. That took a small change to the shared code. A sign-in check could only send requests, so it now also gets the agent’s connection and can subscribe to its notifications.",
        "The first status Junie sends is none, labelled “Not ready”, while its account settles, and the real account follows. A none therefore only counts if nothing better arrives within ten seconds.",
        "Then came the case that changed what I thought the check was for. A JetBrains account without a Junie licence signs in, and Junie reports the account, but it offers no model and refuses every prompt with `model_not_available`. Calling that signed in would be true and useless. So once an account settles, the check gives the session a few more seconds to offer a model. An account that offers none is reported as unconfigured, with a message saying what to do and a flag telling Console that signing in again won’t help.",
        "Keys have their own edges. A `JUNIE_API_KEY` counts as signed in straight away, but a key from an unlicensed account reports the full model catalogue and then fails every model call with `NO_LICENSE`. Only a model call can tell, so that one surfaces at the first turn. A key for your own model provider, such as `JUNIE_ANTHROPIC_API_KEY`, needs no subscription, but Junie prefers its JetBrains provider whenever an account is logged in, so that setup also sets `JUNIE_LLM_PROVIDER`. Console passes both through to sessions.",
      ],
    },
    {
      heading: "A turn that cancels itself",
      paragraphs: [
        "When every model refuses it, Junie ends the turn with the stop reason `cancelled`, although nobody cancelled anything. The shared adapter read `cancelled` as an interruption, so Console would have shown a failed turn as one the user had stopped. I changed it so a turn only counts as interrupted when Switch itself sent the cancel, and a turn the agent cancelled on its own is reported as an error: “Junie cancelled the turn itself, without being interrupted.”",
        "Review found the hole in that. Pressing Cancel or Decline on an approval also answers the agent with cancelled, without going through Switch’s interrupt, so under my rule those turns would have shown as errors too, for Cursor and Antigravity as well as Junie. The fix that landed before the merge tracks whether anyone refused one of the turn’s requests. A cancelled turn after a refusal is an interruption again, and only an agent that cancels unasked is an error. It was a good catch, and a reminder that a change to the shared adapter is a change to every provider on it.",
      ],
    },
    {
      heading: "Testing against the real CLI",
      paragraphs: [
        "The unit tests drive the hooks against a fake ACP agent. There are 25 of them, covering the brave mode for each permission level, MCP registration, model selection, resume, Switch tools running without asking while connector and unregistered tools ask, Always allow staying hidden, a self-cancelled turn reported as an error, subagent and MCP naming, and the sign-in outcomes.",
        "Switch also has a conformance suite that runs the same ten scenarios against each real CLI. Against Junie 26.11.3, with a JetBrains account and my own Anthropic key, 8 passed and 2 were skipped, each with its reason written into the test. Junie asks its questions through ACP elicitation, which the generic adapter does not implement, so the user-input scenario cannot run. In the approval-declined scenario, Junie in Safe mode is told it may not be allowed to run the command and simply answers “declined” without trying, so there is never an approval to decline. Declining is covered by the unit tests instead.",
        "One detail of the harness mattered. It hands the CLI a minimal environment, so a `JUNIE_API_KEY` or `JUNIE_LLM_PROVIDER` set in the shell would never reach Junie, which would then wait for a sign-in it could not complete. The integration test passes every `JUNIE_` variable through explicitly.",
      ],
    },
    {
      heading: "What I would tell the next person adding a CLI",
      paragraphs: [
        "Probe the live CLI before writing a hook. The protocol tells you what a message can contain, and only the CLI tells you what it actually sends.",
        "Read the notifications, not just the responses. Junie’s sign-in state never appears in a response at all.",
        "Ask what “always” means. An option that outlives the session changes more than the session, and a chat room is the wrong place to make that choice.",
        "Check that a provider is usable, not just signed in. One that signs in and then refuses every prompt is worse than one that says it is not ready.",
      ],
    },
    {
      heading: "Try it",
      paragraphs: [
        "Install Junie on the machine your agents run on, with `curl -fsSL https://junie.jetbrains.com/install.sh | bash`, Homebrew, or `npm install -g @jetbrains/junie`. Run `junie` once and sign in on its Account screen with a JetBrains account or a Junie API key, or set a key for your own provider along with `JUNIE_LLM_PROVIDER`. Junie then shows as signed in under Agents in Switch Console, and you can create an agent on it and pick a model. The change is [sandbox-quantum/switch#1761](https://github.com/sandbox-quantum/switch/pull/1761), and Junie documents its ACP mode at [junie.jetbrains.com](https://junie.jetbrains.com/docs/junie-cli-acp.html).",
      ],
    },
  ],
};
