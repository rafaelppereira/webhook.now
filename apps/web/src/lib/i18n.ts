import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
	en: {
		translation: {
			ONBOARDING_TITLE:
				"Allows you to receive and inspect webhook requests. Use your unique webhook URL to send any webhook to it.",
			ONBOARDING_DESCRIPTION:
				"Popular services that send webhooks: Stripe, Shopify, Slack, Mailchimp, Trello, Github and others...",
			ONBOARDING_INACTIVITY_TEXT:
				"Webhooks are deleted after 7 days of inactivity.",
			ONBOARDING_BUTTON_TEXT: "Upgrade plan",
			INPUT_SEARCH_PLACEHOLDER: "Search webhook...",
			WEBHOOK_LIST_EMPTY: "No request yet",
			WEBHOOK_DETAIL_BODY: "Request Body",
			WEBHOOK_DETAIL_QUERY_PARAMS: "Query Parameters",
			WEBHOOK_DETAIL_HEADER: "Headers",
			WEBHOOK_DETAIL_OVERVIEW: "Request Overview",
			SELECT_PLACEHOLDER_NO_DEFINED: "Select an option",
			SELECT_LANGUAGE_PLACEHOLDER: "Language",
			IP_TITLE: "From IP",
			DEVELOP_TAG: "Developed by",
      COPY_TO_CLIPBOARD_MESSAGE_SUCCESS: "Copied webhook URL."
		},
	},
	ptBR: {
		translation: {
			ONBOARDING_TITLE:
				"Permite receber e inspecionar solicitações de webhook. Use seu URL de webhook exclusivo para enviar qualquer webhook para ele.",
			ONBOARDING_DESCRIPTION:
				"Serviços populares que enviam webhooks: Stripe, Shopify, Slack, Mailchimp, Trello, Github e outros...",
			ONBOARDING_INACTIVITY_TEXT:
				"Os webhooks são excluídos após 7 dias de inatividade.",
			ONBOARDING_BUTTON_TEXT: "Atualizar plano",
			INPUT_SEARCH_PLACEHOLDER: "Pesquisar webhook...",
			WEBHOOK_LIST_EMPTY: "Ainda não há solicitação",
			WEBHOOK_DETAIL_BODY: "Corpo da requisição",
			WEBHOOK_DETAIL_QUERY_PARAMS: "Parâmetros de consulta",
			WEBHOOK_DETAIL_HEADER: "Cabeçalhos",
			WEBHOOK_DETAIL_OVERVIEW: "Visão geral da solicitação",
			SELECT_PLACEHOLDER_NO_DEFINED: "Selecione uma opção",
			SELECT_LANGUAGE_PLACEHOLDER: "Linguagem",
			IP_TITLE: "Do IP",
			DEVELOP_TAG: "Desenvolvido por",
      COPY_TO_CLIPBOARD_MESSAGE_SUCCESS: "URL de webhook copiada."
		},
	},
};

i18n.use(initReactI18next).init({
	resources,
	lng: "en",
	interpolation: {
		escapeValue: false,
	},
});

export default i18n;
