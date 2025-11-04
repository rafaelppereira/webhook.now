import { useTranslation } from "react-i18next";

export function WebhookListEmpty() {
	const { t } = useTranslation()

	return (
		<div className="text-center mt-2">
			<h2 className="text-sm text-zinc-500 font-normal">{t('WEBHOOK_LIST_EMPTY')}</h2>
		</div>
	);
}
