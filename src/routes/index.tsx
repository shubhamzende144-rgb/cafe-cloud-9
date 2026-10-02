import { createFileRoute } from "@tanstack/react-router";
import { CafePage } from "@/components/cafe-page";

const TITLE = "Cafe Cloud 9 | Cafe in Pimpri Chinchwad";
const DESCRIPTION =
  "Cafe Cloud 9 is a friendly, pocket-friendly cafe in Pimpri Chinchwad, Sant Tukaram Nagar. Burgers, sandwiches, pizzas and cold coffee from ₹25. Open daily 10 AM to 10 PM. Order on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "cafe in Pimpri Chinchwad, Cafe Cloud 9, Sant Tukaram Nagar cafe, Pimpri Colony cafe, pocket friendly cafe Pune, burgers sandwiches pizza Pimpri",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return <CafePage />;
}
