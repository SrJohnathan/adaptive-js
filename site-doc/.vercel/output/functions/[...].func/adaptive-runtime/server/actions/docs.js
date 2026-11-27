"server";
export async function getFrameworkSummary() {
	return {
		framework: "AdaptiveJS",
		runtime: "server action local",
		node: process.version,
		requestId: crypto.randomUUID()
	};
}

//# sourceMappingURL=docs.js.map
