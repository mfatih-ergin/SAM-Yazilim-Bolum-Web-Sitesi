import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./components/ThemeProvider";
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import SubPage from "./pages/SubPage";
import AkademikKadroPage from "./pages/AkademikKadroPage";
import GenericPage from "./pages/Page";
import NotFound from "./pages/not-found";
import pages from "./data/pages";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function DynamicPage(props: { params: { category: string; slug: string } }) {
  const key = `${props.params.category}/${props.params.slug}`;

  // Akademik kadro sayfaları -> özel bileşen
  if (
    props.params.category === "akademik-kadro" &&
    (props.params.slug === "ogretim-uyeleri" ||
      props.params.slug === "arastirma-gorevlileri")
  ) {
    return <AkademikKadroPage />;
  }

  if (pages[key]) {
    return <SubPage />;
  }

  return <GenericPage />;
}

function Router() {
  return (
    <MainLayout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/:category/:slug" component={DynamicPage} />
        <Route path="/:slug" component={GenericPage} />
        <Route component={NotFound} />
      </Switch>
    </MainLayout>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
