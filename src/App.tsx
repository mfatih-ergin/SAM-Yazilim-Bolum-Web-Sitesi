import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./components/ThemeProvider";
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import SubPage from "./pages/SubPage";
import AkademikKadroPage from "./pages/AkademikKadroPage";
import YonetimPage from "./pages/YonetimPage";
import DersProgramiPage from "./pages/DersProgramiPage";
import BolumHakkindaPage from "./pages/BolumHakkindaPage";
import DuyurularPage from "./pages/DuyurularPage";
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

  if (
    props.params.category === "personel" &&
    props.params.slug === "akademik-kadro"
  ) {
    return <AkademikKadroPage />;
  }

  if (
    props.params.category === "bolum-hakkinda" &&
    props.params.slug === "yonetim"
  ) {
    return <YonetimPage />;
  }

  if (
    props.params.category === "lisans-programi" &&
    props.params.slug === "ders-programi"
  ) {
    return <DersProgramiPage />;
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
        <Route path="/bolum-hakkinda" component={BolumHakkindaPage} />
        <Route path="/duyurular" component={DuyurularPage} />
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
