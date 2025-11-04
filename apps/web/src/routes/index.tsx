import { createFileRoute } from "@tanstack/react-router";
import { OnboardingSection } from "../features/onboarding/components/onboarding-section";

export const Route = createFileRoute("/")({
	component: Index,
});

function Index() {
	return <OnboardingSection />;
}
