import { createFileRoute } from "@tanstack/react-router";
import { WebhookDetail } from "../../components/webhook/webhook-detail";
import { Suspense } from "react";
import { Loader2Icon } from "lucide-react";

export const Route = createFileRoute("/webhook/$id")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<Suspense
			fallback={
				<div className="flex items-center justify-center h-full">
					<Loader2Icon className="size-10 animate-spin text-zinc-500" />
				</div>
			}
		>
			<WebhookDetail />
		</Suspense>
	);
}
