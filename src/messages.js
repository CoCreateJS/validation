import { queryElements } from "@cocreate/utils";
import "@cocreate/render";
import "@cocreate/elements";

export function renderNotifications(data) {
	const templates = queryElements({
		element: document,
		selector: '[template~="notification"]'
	});
	for (const template of templates) template.render?.(data);
}

export async function errorTargets(element) {
    const root = element.getRootNode();
    return (await element.getAttributeAsync("aria-errormessage") || "")
        .trim().split(/\s+/).filter(Boolean)
        .map(id => root.getElementById?.(id)).filter(Boolean);
}

export async function clearError(element) {
    for (const target of await errorTargets(element)) {
        await target.setValue("");
        target.hidden = true;
    }
}

export async function renderErrors({ data }) {
    const shown = new Set();
    const notifications = [];
    for (const error of data) {
        const unlinked = [];
        for (const element of error.elements || []) {
            if (shown.has(element)) continue;
            shown.add(element);
            const targets = await errorTargets(element);
            if (!targets.length) {
                unlinked.push(element);
                continue;
            }
            for (const target of targets) {
                await target.setValue(error.message);
                target.hidden = false;
            }
        }
        if (!error.elements?.length || unlinked.length) {
            notifications.push({ ...error, elements: unlinked });
        }
    }
    if (notifications.length) {
        renderNotifications(notifications);
    }
}
