import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const COMPACT_THRESHOLD_TOKENS = 200_000;
const SUMMARY_FOCUS =
	"Summarize the prior conversation with strong focus on the current goal, key decisions, files read or modified, unresolved issues, and exact next steps.";

export default function (pi: ExtensionAPI) {
	let compacting = false;

	const maybeCompact = (ctx: ExtensionContext, reason: string) => {
		if (compacting) return;

		const usage = ctx.getContextUsage();
		const tokens = usage?.tokens ?? null;
		if (tokens === null || tokens <= COMPACT_THRESHOLD_TOKENS) return;

		compacting = true;

		if (ctx.hasUI) {
			ctx.ui.notify(
				`Context at ${tokens.toLocaleString()} tokens (${reason}); compacting at ${COMPACT_THRESHOLD_TOKENS.toLocaleString()} tokens`,
				"info",
			);
		}

		ctx.compact({
			customInstructions: SUMMARY_FOCUS,
			onComplete: () => {
				compacting = false;
				if (ctx.hasUI) ctx.ui.notify("Context compacted", "info");
			},
			onError: (error) => {
				compacting = false;
				if (ctx.hasUI) ctx.ui.notify(`Compaction failed: ${error.message}`, "error");
			},
		});
	};

	pi.on("agent_end", async (_event, ctx) => {
		maybeCompact(ctx, "after agent turn");
	});

	pi.on("model_select", async (event, ctx) => {
		maybeCompact(ctx, `after model switch to ${event.model.provider}/${event.model.id}`);
	});
}
