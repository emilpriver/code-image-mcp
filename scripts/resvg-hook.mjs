export async function resolve(specifier, context, nextResolve) {
	if (specifier === "@cf-wasm/resvg/workerd") {
		return nextResolve("@cf-wasm/resvg/node", context);
	}
	return nextResolve(specifier, context);
}
