import { CodeBlock } from "../ui/code-block";

import { SectionTitle } from "../section-title";
import { WebhookHeader } from "./webhook-header";
import { SectionDataTable } from "../section-data-table";
import { useTranslation } from "react-i18next";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";
import { webhookDetailSchema } from "../../http/schemas/webhooks";

export function WebhookDetail() {
	const { t } = useTranslation();

	const { id } = useParams({ from: "/webhook/$id" });

	const { data } = useSuspenseQuery({
		queryKey: ["webhook", id],
		queryFn: async () => {
			const response = await fetch(`http://localhost:3333/api/webhooks/${id}`);
			const data = await response.json();

			return webhookDetailSchema.parse(data);
		},
	});

	const overviewData = [
		{
			key: "Method",
			value: data.method,
		},
		{
			key: "Status Code",
			value: String(data.statusCode),
		},
		{
			key: "Content-Type",
			value: data.contentType || "application/json",
		},
		{
			key: "Content-Length",
			value: `${data.contentLength} bytes`,
		},
	];

	const headers = Object.entries(data.headers).map(([key, value]) => {
		return { key, value: String(value) };
	});

	const queryParams = Object.entries(data.queryParams || {}).map(
		([key, value]) => {
			return { key, value: String(value) };
		},
	);

	return (
		<div className="flex h-full flex-col">
			<WebhookHeader
				ip={data.ip}
				method={data.method}
				pathname={data.pathname}
				createdAt={data.createdAt}
			/>

			<div className="flex-1 overflow-y-auto scrollbar-custom">
				<div className="space-y-6 p-6">
					<div className="space-y-4">
						<SectionTitle>{t("WEBHOOK_DETAIL_OVERVIEW")}</SectionTitle>
						<SectionDataTable data={overviewData} />
					</div>

					<div className="space-y-4">
						<SectionTitle>{t("WEBHOOK_DETAIL_HEADER")}</SectionTitle>
						<SectionDataTable data={headers} />
					</div>

					{queryParams.length > 0 && (
						<div className="space-y-4">
							<SectionTitle>{t("WEBHOOK_DETAIL_QUERY_PARAMS")}</SectionTitle>
							<SectionDataTable data={overviewData} />
						</div>
					)}

					{!!data.body && (
						<div className="space-y-4">
							<SectionTitle>{t("WEBHOOK_DETAIL_BODY")}</SectionTitle>
							<CodeBlock code={data.body} />
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
