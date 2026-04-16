import type { PageData } from "./types";
import { bolumHakkindaPages } from "./pages/bolum-hakkinda";
import { personelPages } from "./pages/personel";
import { lisansProgramiPages } from "./pages/lisans-programi";
import { arastirmaPages } from "./pages/arastirma";
import { duyurularPages } from "./pages/duyurular";
import { ogrenciIsleriPages } from "./pages/ogrenci-isleri";
import { egitimPages } from "./pages/egitim";

const pages: Record<string, PageData> = {
  ...bolumHakkindaPages,
  ...personelPages,
  ...lisansProgramiPages,
  ...arastirmaPages,
  ...duyurularPages,
  ...ogrenciIsleriPages,
  ...egitimPages,
};

export default pages;
